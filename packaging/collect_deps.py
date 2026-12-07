"""Copies a DLL and every DLL it needs(transitively, found in the same folder) into another folder.
Usage: python collect_deps.py <source dir> <dll name> <dest dir>"""
import os, shutil, sys
import pefile

src, root_dll, dest = sys.argv[1], sys.argv[2], sys.argv[3]
available = {f.lower(): f for f in os.listdir(src) if f.lower().endswith('.dll')}
todo, done = [root_dll.lower()], set()
while todo:
    name = todo.pop()
    if name in done or name not in available:
        continue
    done.add(name)
    pe = pefile.PE(os.path.join(src, available[name]), fast_load=True)
    pe.parse_data_directories(directories=[
        pefile.DIRECTORY_ENTRY['IMAGE_DIRECTORY_ENTRY_IMPORT'],
        pefile.DIRECTORY_ENTRY['IMAGE_DIRECTORY_ENTRY_DELAY_IMPORT']])
    for attr in ('DIRECTORY_ENTRY_IMPORT', 'DIRECTORY_ENTRY_DELAY_IMPORT'):
        todo += [e.dll.decode().lower() for e in getattr(pe, attr, [])]

os.makedirs(dest, exist_ok=True)
for name in sorted(done):
    shutil.copy2(os.path.join(src, available[name]), dest)
print(f'{len(done)} DLLs copied to {dest}')
