// Replace these placeholders before publishing. WhatsApp uses country code + number, digits only.
const config={phone:'',whatsapp:'',email:'',address:'',hours:'',mapEmbedUrl:''};
const groups=[
['Tax Consultation & Filing',[
['Income Tax Return (ITR) Filing','PAN, income records, Form 16 if applicable, AIS/26AS, deduction evidence','1–7 working days for preparation'],
['GST Registration, Returns & Annual Compliance','PAN, business constitution, address proof, invoices and GST records as applicable','3–10 working days for preparation'],
['TDS Return Filing & Compliance','TAN, challans, deductee PAN and payment records','2–7 working days for preparation'],
['Tax Planning & Advisory','Income, investments, expenses and prior returns','2–7 working days for initial review'],
['Tax Notices & Assessments','Notice, prior filings and supporting records','Initial review in 1–3 working days']]],
['Business & Company Registration',[
['Private Limited / OPC / LLP Registration','Promoter identity and address proof, proposed names, office proof and constitution details','1–3 weeks indicative'],
['Partnership / Sole Proprietorship Setup','Owner or partner identity, business address, partnership deed where applicable','3–10 working days indicative'],
['MSME / Udyam Registration','Aadhaar, PAN, GSTIN where applicable, enterprise details','1–3 working days indicative'],
['Startup India Recognition','Incorporation certificate, entity details and innovation description','1–3 weeks indicative']]],
['Government Licences & Approvals',[
['Labour Licence / Shops & Establishment','Entity proof, premises proof, employee details and applicable establishment records','1–4 weeks indicative'],
['Municipal Trade Licence','Business identity, premises proof and activity details','1–4 weeks indicative'],
['FSSAI Food Licence','Identity, premises, food activity and category-specific documents','2–8 weeks indicative'],
['Import Export Code (IEC)','PAN, bank details and address proof','1–7 working days indicative'],
['Professional Tax Registration','Entity PAN, premises and employee details where applicable','1–3 weeks indicative'],
['Clinical Establishment / Hospital Permits','Facility records, professional credentials, premises and applicable safety approvals','Case-specific; confirm after review']]],
['Accounting & Ongoing Compliance',[
['Bookkeeping & Accounting','Bank statements, invoices, receipts and opening balances','Monthly, by agreed schedule'],
['PF (EPFO) & ESI Registration and Returns','Entity records, employee and payroll details','1–3 weeks indicative'],
['ROC / Annual Company Filings','Financial statements, company records and applicable resolutions','1–3 weeks for preparation'],
['Digital Signature Certificate (DSC)','Identity, address and verification documents','1–5 working days indicative']]]];
const el=id=>document.getElementById(id);
const make=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
groups.forEach(([title,items],i)=>{const card=make('article','');card.append(make('h3',title));const link=make('a','Explore services →');link.href='#category-'+i;card.append(link);el('core').append(card);const section=make('div','');section.id='category-'+i;section.append(make('h3',title));items.forEach(([name,docs,time])=>{const d=make('details','');d.append(make('summary',name),make('p','Documents required (indicative): '+docs),make('p','Estimated timeline (illustrative, not guaranteed): '+time));section.append(d);el('service-select').append(new Option(name,name));});el('service-list').append(section);});
el('menu').addEventListener('click',()=>{const open=el('links').classList.toggle('open');el('menu').setAttribute('aria-expanded',String(open));});el('links').addEventListener('click',()=>{el('links').classList.remove('open');el('menu').setAttribute('aria-expanded','false');});
function contact(id,value,prefix,fallback){const target=el(id);if(value){const a=make('a',value);a.href=prefix+value;target.append(a);}else target.textContent=fallback;}
contact('phone',config.phone,'tel:','Phone: To be updated');contact('email',config.email,'mailto:','Email: To be updated');el('address').textContent=config.address||'Office address: To be updated';el('hours').textContent=config.hours||'Working hours: To be updated';if(config.mapEmbedUrl.startsWith('https://www.google.com/maps/embed?')){const frame=document.createElement('iframe');frame.src=config.mapEmbedUrl;frame.title='Office location';frame.loading='lazy';el('map').append(frame);}
const validWhatsApp=()=>/^\d{8,15}$/.test(config.whatsapp);el('whatsapp').addEventListener('click',e=>{e.preventDefault();if(validWhatsApp())window.open('https://wa.me/'+config.whatsapp,'_blank','noopener,noreferrer');else el('status').textContent='Business WhatsApp number has not been configured.';});
el('inquiry').addEventListener('submit',e=>{e.preventDefault();if(!validWhatsApp()){el('status').textContent='Business WhatsApp number has not been configured. No inquiry was sent.';return;}const data=new FormData(e.target);const message='Consultation inquiry\n'+Array.from(data,([k,v])=>k+': '+v).join('\n');window.open('https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');el('status').textContent='Review and send your inquiry in WhatsApp. It has not been sent automatically.';});
const checklists={GST:'GST Registration — indicative checklist\nPAN\nEntity constitution proof\nBusiness address proof\nPromoter details\nApplicable authorization\nVerify requirements at https://www.gst.gov.in/',Company:'Company setup — indicative checklist\nProposed names\nPromoter identity and address proof\nRegistered office proof and NOC if applicable\nBusiness objectives and ownership details\nVerify requirements at https://www.mca.gov.in/'};document.querySelectorAll('[data-download]').forEach(b=>b.addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([checklists[b.dataset.download]],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download=b.dataset.download+'-checklist.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}));el('year').textContent=new Date().getFullYear();


const form = document.querySelector("#contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.querySelector("#name").value;
    const phone = document.querySelector("#phone").value;
    const email = document.querySelector("#email").value;
    const service = document.querySelector("#service").value;
    const message = document.querySelector("#message").value;

    const myNumber = "91XXXXXXXXXX";

    const text = `New Website Inquiry

Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service}
Message: ${message}`;

    const url = `https://wa.me/${myNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
});