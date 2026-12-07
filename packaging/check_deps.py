"""Fails if a shipped EXE/DLL imports a DLL that is neither in the package nor part of Windows,
or imports a debug runtime(those exist only on developer machines). Usage: python check_deps.py <dir>"""
import glob, os, sys
import pefile

root = sys.argv[1]
files = glob.glob(os.path.join(root, '**', '*.dll'), recursive=True) + glob.glob(os.path.join(root, '*.exe'))
shipped = {os.path.basename(f).lower() for f in files}
sysdir = os.path.join(os.environ.get('SystemRoot', r'C:\Windows'), 'System32')
problems = []
for f in files:
    pe = pefile.PE(f, fast_load=True)
    pe.parse_data_directories(directories=[
        pefile.DIRECTORY_ENTRY['IMAGE_DIRECTORY_ENTRY_IMPORT'],
        pefile.DIRECTORY_ENTRY['IMAGE_DIRECTORY_ENTRY_DELAY_IMPORT']])
    for attr in ('DIRECTORY_ENTRY_IMPORT', 'DIRECTORY_ENTRY_DELAY_IMPORT'):
        for entry in getattr(pe, attr, []):
            dll = entry.dll.decode().lower()
            debug_rt = dll in ('ucrtbased.dll', 'vcruntime140d.dll', 'vcruntime140_1d.dll', 'msvcp140d.dll') or dll.endswith('_debug.dll')
            if debug_rt or (dll not in shipped and not dll.startswith(('api-ms-', 'ext-ms-'))
                            and not os.path.exists(os.path.join(sysdir, dll))):
                problems.append(f'{os.path.relpath(f, root)} -> {dll}')

print('\n'.join(problems) if problems else 'All DLL dependencies OK')
sys.exit(1 if problems else 0)
