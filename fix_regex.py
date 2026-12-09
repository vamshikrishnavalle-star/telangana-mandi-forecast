import re

path = r'c:\Users\vamshi krishna\Downloads\telangana-mandi-forecast\frontend\src\context\LanguageContext.tsx'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace 4 backslashes before { and } with 1 backslash
# The line looks like: text = text.replace(new RegExp(`\\\\{${paramKey}\\\\}`, 'g'), String(paramVal));
# We want:             text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramVal));
# In file bytes: 4 real backslashes (\\\\ in raw string) -> 1 real backslash (\\ in raw string) before { and }

# Find the exact pattern and replace
old_line = "        text = text.replace(new RegExp(`" + "\\\\" * 4 + "{${paramKey}" + "\\\\" * 4 + "}`, 'g'), String(paramVal));"
new_line = "        text = text.replace(new RegExp(`" + "\\\\" * 2 + "{${paramKey}" + "\\\\" * 2 + "}`, 'g'), String(paramVal));"

print("OLD:", repr(old_line))
print("NEW:", repr(new_line))
print("Found:", old_line in content)

if old_line in content:
    content = content.replace(old_line, new_line)
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(content)
    print("Fixed!")
else:
    # Try another approach: just replace 4 consecutive backslashes with 2
    # on lines containing paramKey
    lines = content.split('\n')
    for i, line in enumerate(lines):
        if 'paramKey' in line and 'RegExp' in line:
            print(f"Line {i}: {repr(line)}")
            # Replace quadruple backslash with double
            fixed = line.replace('\\\\\\\\', '\\\\')
            if fixed != line:
                lines[i] = fixed
                print(f"Fixed to: {repr(fixed)}")
    content = '\n'.join(lines)
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(content)
    print("Fixed via line scan!")
