from pypdf import PdfReader
path = r"c:\Users\Keshav Gupta\Desktop\manish\2ndsem_internship_project_allocation_list.pdf"
reader = PdfReader(path)
print('pages', len(reader.pages))
for i, page in enumerate(reader.pages):
    text = page.extract_text() or ''
    print(f'--- PAGE {i+1} ---')
    print(text[:8000])
    print()
