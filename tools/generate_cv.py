from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib import colors
from xml.sax.saxutils import escape
import json
from pathlib import Path
p=Path(__file__).resolve().parents[1]; d=json.loads((p/'data/portfolio.json').read_text())
styles={k:ParagraphStyle(k,fontName=f,fontSize=s,leading=l,spaceAfter=a,textColor=colors.black) for k,f,s,l,a in [('name','Helvetica-Bold',19,22,3),('contact','Helvetica',9,11,7),('head','Helvetica-Bold',11,13,3),('role','Helvetica-Bold',9,11,1),('body','Helvetica',8.5,10.5,2),('bullet','Helvetica',8.5,10.5,2)]}
styles['bullet'].leftIndent=10;styles['bullet'].firstLineIndent=-8
story=[]
def add(t,k):story.append(Paragraph(escape(t),styles[k]))
add('CHI HANG LEUNG (KEVIN)','name');add('Hong Kong | kevinlchwork@gmail.com | linkedin.com/in/kevinleungch/','contact')
add('PROFESSIONAL SUMMARY','head');add('Private Banking and Investment Operations professional with experience in trade surveillance, structured products, transaction investigations and AML/KYC controls. Skilled in Excel, Power BI, SQL and Bloomberg.','body')
add('EXPERIENCE','head')
for item in d['experience']:
 add(item['name']+' | '+item['dates'],'role');add(item['title'],'body')
 for h in item['highlights']:add('• '+h,'bullet')
 story.append(Spacer(1,3))
add('SELECTED PROJECTS','head')
for item in d['projects']:
 add(item['name']+' | '+item['dates'],'role');add(item['title']+'. '+item['highlights'][0],'body')
add('EDUCATION','head')
for item in d['education']:add(item['name']+' | '+item['dates']+' | '+item['title'],'body')
add('SKILLS & CREDENTIALS','head')
for k,v in d['skills'].items():add(k+': '+', '.join(v),'body')
SimpleDocTemplate(str(p/'Kevin_Leung_CV.pdf'),pagesize=(595.28,841.89),rightMargin=35,leftMargin=35,topMargin=26,bottomMargin=26).build(story)
