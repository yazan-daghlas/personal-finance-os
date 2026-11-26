'use strict';
const C=Core,$=id=>document.getElementById(id),app=$('app'),dlg=$('dialog');
const dict={};`home|الرئيسية|Home
activity|الحركات|Activity
accounts|الحسابات|Accounts
plan|التخطيط|Plan
more|المزيد|More
settings|الإعدادات|Settings
reports|التقارير|Reports
debts|الديون والسلف|Debts & loans
budgets|الميزانيات|Budgets
goals|أهداف الادخار|Savings goals
recurring|الدفعات والاشتراكات|Recurring & subscriptions
assets|الممتلكات والاستثمارات|Assets & investments
wishlist|المشتريات المستقبلية|Wishlist
projects|المشاريع|Projects
planned|التقويم والتوقعات|Calendar & forecast
documents|الفواتير والضمانات|Receipts & warranties
audit|سجل التعديلات|Audit log
backup|النسخ الاحتياطي|Backup
cash|كاش|Cash
bank|بنك|Bank
wallet|محفظة|Wallet
saving|توفير|Savings
other|أخرى|Other
food|أكل وشرب|Food & drink
transport|مواصلات|Transport
education|تعليم|Education
tech|تكنولوجيا|Technology
fun|ترفيه|Entertainment
health|صحة|Health
housing|سكن وفواتير|Housing & bills
work|عمل ومشاريع|Work & projects
salary|راتب|Salary
allowance|مصروف شخصي|Allowance
gift|هدية|Gift
income|دخل|Income
expense|مصروف|Expense
transfer|تحويل|Transfer
refund|استرداد مصروف|Refund
lend|تسليف شخص|Lend
borrow|اقتراض|Borrow
repay|تسديد دين|Repay debt
collect|استرداد سلفة|Collect loan
adjustUp|تسوية بالزيادة|Adjustment up
adjustDown|تسوية بالنقص|Adjustment down
balance|الرصيد النقدي|Liquid balance
available|متاح بعد الحجز|Available after reserves
net|صافي الثروة|Net worth
owed|إلك عند الآخرين|Owed to you
owe|عليك للآخرين|You owe
reserved|مخصص للادخار|Reserved for goals
emergency|احتياطي الطوارئ|Emergency reserve
month|هذا الشهر|This month
add|إضافة|Add
edit|تعديل|Edit
delete|حذف|Delete
save|حفظ|Save
cancel|إلغاء|Cancel
name|الاسم|Name
amount|المبلغ|Amount
currency|العملة|Currency
account|الحساب|Account
to|الحساب المستلم|Destination account
target|المبلغ المستلم|Received amount
type|النوع|Type
category|التصنيف|Category
note|ملاحظات|Notes
date|التاريخ|Date
start|من تاريخ|From date
end|إلى تاريخ|To date
opening|الرصيد الابتدائي|Opening balance
empty|لا توجد بيانات بعد|Nothing here yet
firstAccount|أضف حسابك الأول لتبدأ تسجيل الحركات.|Add your first account to start recording transactions.
newTx|حركة جديدة|New transaction
recent|آخر الحركات|Recent transactions
all|الكل|All
language|اللغة|Language
theme|المظهر|Appearance
dark|داكن|Dark
light|فاتح|Light
base|عملة العرض|Display currency
rates|أسعار الصرف اليدوية (شيكل لكل وحدة)|Manual FX rates (ILS per unit)
ratesNote|الأسعار الأولية أمثلة فقط؛ عدّلها حسب أسعارك الفعلية.|Initial rates are examples only; replace them with your actual rates.
confirmRates|تأكيد أسعار الصرف|Confirm FX rates
saved|تم الحفظ|Saved
error|تعذر الحفظ، تحقق من البيانات.|Could not save; check your inputs.
invalid_amount|المبلغ غير صحيح أو دقته غير مدعومة.|Invalid amount or precision.
invalid_debt|اختر دينًا بنفس العملة والنوع.|Select a debt with matching currency and direction.
overpayment|المبلغ أكبر من الدين المتبقي.|Amount exceeds outstanding debt.
invalid_transfer|راجع الحساب المستلم والمبلغ.|Check destination and amount.
invalid_transaction|راجع بيانات الحركة.|Check transaction details.
confirmDelete|هل تريد حذف هذا السجل؟|Delete this record?
linked|لا يمكن حذف سجل مرتبط بحركات مالية.|Cannot delete a record linked to transactions.
remaining|المتبقي|Remaining
person|الشخص|Person
direction|الاتجاه|Direction
existingDebt|مبلغ قديم قبل استخدام التطبيق|Existing amount before using app
limit|الحد المالي|Budget limit
savedAmount|المبلغ المحجوز من رصيدك|Amount reserved from your balance
goalAmount|المبلغ المستهدف|Target amount
value|القيمة الحالية|Current value
purchase|سعر الشراء|Purchase price
warranty|انتهاء الضمان|Warranty expiry
frequency|التكرار|Frequency
daily|يومي|Daily
weekly|أسبوعي|Weekly
monthly|شهري|Monthly
yearly|سنوي|Yearly
next|موعد الدفعة القادمة|Next due date
markPaid|تسجيل الدفعة|Record payment
subscription|اشتراك|Subscription
installment|قسط|Installment
bill|فاتورة|Bill
paymentCount|عدد الدفعات المتبقية (0 = مستمر)|Payments remaining (0 = ongoing)
priority|الأولوية|Priority
high|عالية|High
normal|عادية|Normal
low|منخفضة|Low
project|المشروع|Project
none|بدون|None
profit|الفائض|Surplus
plannedIn|دخل متوقع|Expected income
plannedOut|دفعة متوقعة|Expected expense
forecast|الرصيد المتوقع|Projected balance
scenario|محاكاة شراء|Purchase simulation
scenarioHint|تجربة قرار مالي بدون تسجيل حركة.|Test a decision without recording a transaction.
calculate|احسب|Calculate
result|النتيجة|Result
export|تصدير نسخة مشفرة|Export encrypted backup
import|استرجاع نسخة مشفرة|Restore encrypted backup
password|كلمة مرور النسخة|Backup password
backupHint|احفظ النسخة في Files خارج التطبيق. حذف بيانات الموقع قد يفقد البيانات.|Save the backup in Files outside the app. Clearing site data may erase records.
restoreConfirm|سيتم استبدال البيانات الحالية بالكامل. هل تريد المتابعة؟|Current data will be replaced. Continue?
restored|تم استرجاع النسخة|Backup restored
csv|تصدير الحركات CSV|Export transactions CSV
print|طباعة / حفظ PDF|Print / save PDF
persist|طلب حماية التخزين من الحذف التلقائي|Request persistent storage
persistOK|التخزين الدائم مفعّل حسب المتصفح.|Persistent storage granted by browser.
persistNo|المتصفح لم يضمن التخزين الدائم. احتفظ بنسخة خارجية.|Browser did not guarantee persistent storage. Keep external backups.
file|ملف مرفق|Attachment
fileLimit|حد الملف 3 MB|File limit: 3 MB
open|فتح|Open
fileTooBig|الملف أكبر من الحد المسموح.|File exceeds size limit.
customCategories|تصنيفات مخصصة|Custom categories
reconcile|مطابقة الرصيد|Reconcile balance
actualBalance|الرصيد الفعلي|Actual balance
need|ضروري|Essential
want|كماليات|Discretionary
purpose|الأولوية المالية|Spending purpose
search|بحث|Search
filter|تصفية|Filter
period|الفترة|Period
lastBackup|آخر تصدير نسخة|Last backup export
never|لا يوجد|Never
privacy|البيانات محفوظة على هذا الجهاز فقط. لا يوجد خادم بيانات أو تتبع.|Data stays on this device. No data server or tracking.
lock|قفل التطبيق|App lock
setLock|تفعيل قفل مشفر|Enable encrypted lock
unlock|فتح القفل|Unlock
lockNow|قفل الآن|Lock now
removeLock|إلغاء القفل المشفر|Disable encrypted lock
passHint|استخدم عبارة مرور طويلة واحفظها؛ لا يمكن استعادتها إذا نسيتها.|Use a long passphrase and keep it safe; it cannot be recovered.
wrongPassword|كلمة المرور خاطئة أو الملف تالف.|Wrong password or corrupted data.
newPassword|عبارة المرور (8 أحرف على الأقل)|Passphrase (at least 8 characters)
confirmPassword|أعد كتابة عبارة المرور|Repeat passphrase
mismatch|كلمتا المرور غير متطابقتين.|Passphrases do not match.
forecastNote|تقدير مبني على الرصيد الحالي والدفعات المسجلة فقط، وليس ضمانًا.|Estimate based on current balance and recorded plans only, not a guarantee.
manualValue|القيمة تُحدّث يدويًا، ولا تنشئ حركة شراء تلقائيًا.|Values are updated manually; no purchase transaction is created automatically.
monthlyFlow|صافي التدفق الشهري|Monthly net flow
categoryBreakdown|توزيع المصروف|Expense breakdown
essential|الضروري مقابل الكماليات|Essential vs discretionary
quick|إضافة سريعة|Quick add
allTime|كل الفترة|All time
notice|تنبيه|Notice
completed|مكتمل|Completed
active|نشط|Active
pastDue|متأخر|Overdue
updated|آخر تحديث|Updated
expenseOnly|المصاريف فقط|Expenses only
investment|استثمار|Investment
property|ممتلكات|Property
priceHistory|سجل أسعار المشتريات|Purchase price history
merchant|المحل / الجهة|Merchant
item|اسم المنتج|Item name
installHint|على iPhone افتح الرابط في Safari ثم مشاركة ← إضافة إلى الشاشة الرئيسية.|On iPhone, open the link in Safari, then Share → Add to Home Screen.
quickActions|الحركات المتكررة|Quick templates
template|حفظ كقالب سريع|Save as quick template
action|العملية|Action
create|إنشاء|Create
update|تحديث|Update
remove|حذف|Remove
noNetwork|يعمل بدون إنترنت بعد التحميل الأول|Offline after initial load
budgetUsed|المصروف ضمن الميزانية|Budget used
negativeReserve|المبالغ المحجوزة تتجاوز رصيدك.|Reserves exceed your balance.
plannedDate|موعد متوقع|Expected date
outstanding|التزامات الديون|Outstanding debts
committed|دفعات قادمة خلال 30 يوم|Upcoming payments in 30 days
safeAvailable|متاح بعد الالتزامات والحجز|Available after commitments and reserves
restoreInvalid|النسخة ليست بصيغة صحيحة.|Invalid backup format.
clear|مسح|Clear
endDate|تاريخ الاستحقاق|Due date
optional|اختياري|Optional
paid|مدفوع|Paid
newCategory|اسم التصنيف|Category name
adjust|تسوية|Adjust
noChange|الرصيد مطابق.|Balance matches.
rateWarning|أسعار العملات غير مؤكدة؛ الإجماليات تقديرية.|FX rates unconfirmed; totals are estimates.
manualAsset|سجل أصل أو استثمار|Record asset or investment
loss|ربح / خسارة القيمة|Value gain / loss
unallocated|غير مخصص|Unallocated
asOf|حتى تاريخ|As of
backupWarning|النسخة المشفرة ليست مزامنة تلقائية.|Encrypted export is not automatic synchronization.
securityNote|القفل اختياري. بدونه تبقى البيانات داخل IndexedDB بدون تشفير إضافي.|Lock is optional. Without it, IndexedDB data has no additional encryption.
noAccountDelete|احذف الحركات المرتبطة أولًا.|Remove linked transactions first.
forecastDays|أفق التوقع (أيام)|Forecast horizon (days)
status|الحالة|Status
close|إغلاق|Close
attach|ربط بحركة مالية|Link to transaction
transaction|الحركة المالية|Transaction
expected|المتوقع|Expected
actual|الفعلي|Actual
projectNote|اربط الحركات بالمشروع لمتابعة تكاليفه ودخله.|Link transactions to a project to track income and costs.
reserveNote|الحجز لا ينقل المال بين الحسابات ولا يُعد مصروفًا.|Reserving money does not transfer it or count as expense.
filterCategory|كل التصنيفات|All categories
budgetPeriod|فترة الميزانية|Budget period
custom|مخصصة|Custom
activeBudget|ميزانية الفترة الحالية|Current period budget
addAccount|إضافة حساب|Add account
unlockHint|بياناتك مشفرة محليًا.|Your data is encrypted locally.
local|محلي|Local
updatedRates|تم تحديث أسعار الصرف|FX rates updated
backupFailed|تعذر إنشاء النسخة.|Backup failed
transactionEdit|تعديل الحركة|Edit transaction
exportNote|ملف CSV غير مشفر.|CSV is not encrypted.
previous|الشهر السابق|Previous month
monthCompare|مقارنة الشهر السابق|Previous month comparison
forecastAll|المواعيد القادمة|Upcoming dates
balanceWarning|قد ينتج عن الحركة رصيد سالب.|This transaction may result in a negative balance.
reconcileNote|التسوية تعدّل الرصيد ولا تُحسب دخلاً أو مصروفًا.|Adjustment changes balance, not income or expense.
noForecast|لا توجد التزامات أو توقعات مسجلة.|No obligations or forecasts recorded.
archive|إيقاف الدفعة|Stop recurring payment
record|تسجيل|Record
history|السجل|History
current|الحالي|Current
byCurrency|الأرصدة حسب العملة|Balances by currency
flowCurrency|الدخل والمصروف حسب العملة|Income and expenses by currency
trend|اتجاه الدخل والمصروف - آخر 6 أشهر|Income and expense trend - last 6 months
savingRate|نسبة الفائض من الدخل|Surplus rate
spendingDaily|متوسط المصروف اليومي للفترة|Daily spending for period
allReports|كل التقارير والإحصائيات|All reports and analytics
ILS|شيكل إسرائيلي (ILS)|Israeli shekel (ILS)
EGP|جنيه مصري (EGP)|Egyptian pound (EGP)
USD|دولار أمريكي (USD)|US dollar (USD)
JOD|دينار أردني (JOD)|Jordanian dinar (JOD)
EUR|يورو (EUR)|Euro (EUR)
GBP|جنيه إسترليني (GBP)|British pound (GBP)
fxHistoryNote|الحركات الجديدة تحفظ أسعار الصرف وقت التسجيل. الحركات القديمة قد تستخدم سعر العرض الحالي عند تبديل عملة العرض.|New transactions retain FX snapshots. Older transactions may use the current display rate when changing display currency.
period|الفترة|Period
allTime|كل الفترة|All time
last7|آخر 7 أيام|Last 7 days
last30|آخر 30 يومًا|Last 30 days
thisYear|هذه السنة|This year
monthToDate|هذا الشهر حتى اليوم|Month to date
netCurrent|صافي الثروة الحالي|Current net worth
currentBalance|الرصيد الحالي|Current balance
baseNote|الإجماليات المحوّلة تقديرية حتى تؤكد أسعار الصرف يدويًا من الإعدادات.|Converted totals are estimates until you confirm manual FX rates.
quickMore|تفاصيل اختيارية|Optional details
moreTypes|أنواع أخرى|Other types
rememberHint|يتم تذكر آخر اختياراتك بعد الحفظ.|Your last selections are remembered after saving.
quickSave|حفظ الحركة|Save transaction
chooseDebt|اختر السلفة أو الدين|Select a loan or debt
chooseTarget|الحساب المستلم|Receiving account
appVersion|إصدار التطبيق|App version
checkUpdates|التحقق من التحديثات|Check for updates
updateFound|تم العثور على تحديث|Update found
updateChecked|تم التحقق من التحديثات|Updates checked
updateOffline|اتصل بالإنترنت للتحقق|Connect to the internet to check
updateFailed|تعذر التحقق من التحديثات|Update check failed
updateUnsupported|التحديث التلقائي غير مدعوم هنا|Automatic updates unsupported here`.split('\n').forEach(x=>{const [k,a,e]=x.split('|');dict[k]={ar:a,en:e}});
const APP_VERSION='0.1.4';
let updateRegistration=null,updatePending=false,updateReloading=false;
async function applyUpdate(){if(!updatePending||updateReloading||dlg.open||page==='settings'&&document.activeElement?.matches('input,select,textarea')||document.activeElement?.matches('#unlockForm input'))return;updateReloading=true;await saving.catch(()=>{});location.reload()}
async function checkUpdates(manual=false){if(!('serviceWorker'in navigator)){if(manual)notify('updateUnsupported');return}if(!navigator.onLine){if(manual)notify('updateOffline');return}try{const r=updateRegistration||await navigator.serviceWorker.getRegistration('./');if(!r)return;await r.update();if(manual)notify(updatePending||r.installing||r.waiting?'updateFound':'updateChecked');if(updatePending)await applyUpdate()}catch(e){if(manual)notify('updateFailed')}}
async function setupUpdates(){if(!('serviceWorker'in navigator))return;let controlled=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!controlled){controlled=true;return}updatePending=true;applyUpdate()});dlg.addEventListener('close',()=>applyUpdate());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdates()});window.addEventListener('online',()=>checkUpdates());updateRegistration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});await checkUpdates()}

let state, db, vault=null, passKey=null, salt=null, page='home', sub='budgets', filter={search:'',type:'all',start:'',end:''}, report={start:C.monthStart(),end:C.monthEnd()}, horizon=30, toastTimer, saving=Promise.resolve(), uiLang='ar';
const t=k=>dict[k]?.[state?.settings.lang||uiLang]||k;const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const opt=(v,l,sel)=>`<option value="${esc(v)}" ${String(v)===String(sel)?'selected':''}>${esc(l)}</option>`;const money=(x,c=state.settings.base)=>`<span class="amount">${esc(new Intl.NumberFormat(state.settings.lang==='ar'?'ar-PS':'en-US',{style:'currency',currency:c,maximumFractionDigits:C.currencies[c],minimumFractionDigits:C.currencies[c]}).format(x))}</span>`;const amt=(n,c)=>money(C.major(n,c),c);const name=(xs,id)=>xs.find(x=>x.id===id)?.name||t('none');const cat=k=>state.categories.find(c=>c.id===k)?.name||t(k);const notify=k=>{const x=$('toast');x.textContent=t(k);x.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>x.style.display='none',3000)};
const txTypes=['expense','income','transfer','refund','lend','borrow','repay','collect','adjustUp','adjustDown'];const categories=()=>[...['food','transport','education','tech','fun','health','housing','work','salary','allowance','gift','other'].map(k=>[k,t(k)]),...state.categories.map(x=>[x.id,x.name])];const accs=()=>state.accounts.map(x=>[x.id,x.name+' · '+x.currency]);const curr=()=>Object.keys(C.currencies).map(x=>[x,t(x)]);const yes=()=>[[true,t('active')],[false,t('completed')]];const projects=()=>[['',t('none')],...state.projects.map(x=>[x.id,x.name])];const today=C.today;
function removeLegacyDB(){try{const q=indexedDB.deleteDatabase('finance-os-local');q.onblocked=()=>console.info('Legacy database cleanup pending until old tabs close');q.onerror=()=>console.warn('Legacy database cleanup failed')}catch(e){console.warn(e)}}
function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open('finance-os-local-v2',1);r.onupgradeneeded=()=>r.result.createObjectStore('data');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}function dbGet(k){return new Promise((res,rej)=>{const r=db.transaction('data').objectStore('data').get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}function dbPut(k,v){return new Promise((res,rej)=>{const q=db.transaction('data','readwrite');q.objectStore('data').put(v,k);q.oncomplete=res;q.onerror=()=>rej(q.error);q.onabort=()=>rej(q.error)})}
const enc=new TextEncoder(),dec=new TextDecoder();const b64=b=>{let a='';for(const n of new Uint8Array(b))a+=String.fromCharCode(n);return btoa(a)};const un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));async function derive(p,s){const k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:s,iterations:310000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}async function seal(data,key,s){const iv=crypto.getRandomValues(new Uint8Array(12));const buf=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(data)));return {format:'finance-os-encrypted-v1',salt:b64(s),iv:b64(iv),data:b64(buf)}}async function unseal(v,key){return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(v.iv)},key,un64(v.data))))}function persist(){const copy=structuredClone(state),k=passKey,sl=salt;saving=saving.catch(()=>{}).then(async()=>dbPut('vault',k?{...await seal(copy,k,sl),lang:copy.settings.lang}:{plain:copy}));return saving}async function commit(fn,action='update',detail=''){const old=structuredClone(state);try{fn();state.audit.unshift({id:C.uid(),date:new Date().toISOString(),action,detail});state.audit=state.audit.slice(0,3000);await persist();render();notify('saved')}catch(e){state=old;notify(dict[e.message]?e.message:'error');throw e}}
function button(label,fn,cls=''){return `<button type="button" class="${cls}" data-do="${esc(fn)}">${esc(t(label))}</button>`}function panel(h,body){return `<section class="panel"><h2>${esc(t(h))}</h2>${body}</section>`}function empty(){return `<div class="empty">${t('empty')}</div>`}function row(a,b,small=''){return `<div class="row item"><div><div class="name">${a}</div>${small?`<small>${small}</small>`:''}</div><div>${b}</div></div>`}function bar(n,max){return `<div class="bar"><i class="${n>max?'over':''}" style="width:${Math.min(100,Math.max(0,max?n/max*100:0))}%"></i></div>`}function metric(k,v,cls=''){return `<div class="panel"><small>${t(k)}</small><div class="${cls}">${money(v)}</div></div>`}function nav(){return `<nav class="nav">${[['home','⌂'],['activity','↔'],['accounts','▣'],['plan','◎'],['more','☰']].map(([k,i])=>`<button data-do="nav:${k}" class="${page===k?'active':''}"><span>${i}</span>${t(k)}</button>`).join('')}</nav><button class="fab" data-do="tx" aria-label="${t('newTx')}">+</button>`}function txRow(x){const plus=['income','refund','collect','borrow','adjustUp'].includes(x.type);return row(`${esc(x.note||cat(x.category)||t(x.type))}`,`<button class="link ${x.type==='transfer'?'':plus?'positive':'negative'}" data-do="tx:${x.id}">${x.type==='transfer'?'↔':plus?'+':'−'} ${amt(x.amount,x.currency)}</button>`,`${t(x.type)} · ${esc(name(state.accounts,x.account))} · ${x.date}`)}
function dueItems(days=30){const end=new Date();end.setDate(end.getDate()+days);const cutoff=`${end.getFullYear()}-${String(end.getMonth()+1).padStart(2,'0')}-${String(end.getDate()).padStart(2,'0')}`;const out=state.planned.filter(x=>!x.done&&x.date<=cutoff).map(x=>({name:x.name,date:x.date,amount:C.convert(state,x.amount,x.currency),in:x.direction==='plannedIn'}));for(const x of state.recurring.filter(x=>x.active!==false)){let d=x.date,count=0;while(d<=cutoff&&count<400&&(!x.limited||count<x.count)){out.push({name:x.name,date:d,amount:C.convert(state,x.amount,x.currency),in:x.direction==='plannedIn'});d=C.nextDate(d,x.frequency);count++}}return out.sort((a,b)=>a.date.localeCompare(b.date))}
function currencyPanel(from='',to='9999',flows=false){const data=C.currencySummary(state,from,to);return panel(flows?'flowCurrency':'byCurrency',data.map(x=>row(esc(t(x.currency)),flows?'<div class="positive">+ '+amt(x.income,x.currency)+'</div><div class="negative">− '+amt(x.expense,x.currency)+'</div>':amt(x.balance,x.currency))).join('')||empty())}
function trendPanel(){const d=new Date();d.setDate(1);const months=[];for(let i=5;i>=0;i--){const a=new Date(d.getFullYear(),d.getMonth()-i,1);const date=a.getFullYear()+'-'+String(a.getMonth()+1).padStart(2,'0')+'-01';months.push({label:new Intl.DateTimeFormat(uiLang==='ar'?'ar-PS':'en-US',{month:'short',year:'2-digit'}).format(a),...C.flow(state,date,C.monthEnd(date))})}const max=Math.max(1,...months.flatMap(x=>[x.income,x.expense]));return panel('trend',months.map(x=>'<div class="fx-trend"><small>'+esc(x.label)+'</small><div><div class="row"><small>'+t('income')+'</small>'+money(x.income)+'</div>'+bar(x.income,max)+'<div class="row"><small>'+t('expense')+'</small>'+money(x.expense)+'</div><div class="expense-trend">'+bar(x.expense,max)+'</div></div></div>').join(''))}
function home(){const z=C.totals(state),f=C.flow(state,C.monthStart(),C.monthEnd()),due=dueItems().filter(x=>!x.in).reduce((a,x)=>a+x.amount,0);return `<div class="panel hero"><small>${t('balance')}</small><div class="big">${money(z.cash)}</div><div class="row"><small>${t('safeAvailable')}</small><strong>${money(z.available-due)}</strong></div><small>${t('committed')} ${money(due)}</small></div>${!state.accounts.length?panel('notice',`<p>${t('firstAccount')}</p>${button('addAccount','new:accounts','primary full')}`):''}${!state.settings.ratesConfirmed?`<p class="muted notice">${t('rateWarning')} ${button('settings','nav:settings','link')}</p>`:''}<div class="grid">${metric('income',f.income,'positive')}${metric('expense',f.expense,'negative')}${metric('net',z.net)}${metric('reserved',z.reserved)}${metric('owed',z.owed)}${metric('owe',z.owe)}</div><div class="section">${currencyPanel()}${button('allReports','nav:reports','primary full')}${panel('recent',state.transactions.length?[...state.transactions].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(txRow).join(''):empty())}${panel('quickActions',button('newTx','tx','primary full')+(state.templates||[]).map(x=>row(esc(x.note||cat(x.category)),button('add',`template:${x.id}`,'link'))).join(''))}</div>`}
function accountsPage(){return `${button('addAccount','new:accounts','primary full')}<div class="section">${state.accounts.map(x=>`<div class="panel"><div class="row"><div><h3>${esc(x.name)}</h3><small>${t(x.kind)} · ${x.currency}</small></div><strong>${amt(C.balance(state,x.id),x.currency)}</strong></div><div class="actions">${button('edit',`edit:accounts:${x.id}`)}${button('reconcile',`reconcile:${x.id}`)}</div></div>`).join('')||empty()}</div>`}
function activity(){const list=state.transactions.filter(x=>(filter.type==='all'||x.type===filter.type)&&(!filter.start||x.date>=filter.start)&&(!filter.end||x.date<=filter.end)&&[x.note,cat(x.category),name(state.accounts,x.account),x.merchant,x.item].join(' ').toLowerCase().includes(filter.search.toLowerCase())).sort((a,b)=>b.date.localeCompare(a.date));return `<div class="panel stack"><input id="search" placeholder="${t('search')}" value="${esc(filter.search)}"><select id="typeFilter">${[['all',t('all')],...txTypes.map(x=>[x,t(x)])].map(([v,l])=>opt(v,l,filter.type)).join('')}</select><div class="split"><div><label>${t('start')}</label><input id="filterStart" type="date" value="${filter.start}"></div><div><label>${t('end')}</label><input id="filterEnd" type="date" value="${filter.end}"></div></div>${button('filter','filter','primary')}</div>${panel('activity',list.map(txRow).join('')||empty())}`}
const defs={accounts:()=>[['name','text'],['kind','select',['cash','bank','wallet','saving','other'].map(k=>[k,t(k)]),'cash','type'],['currency','select',curr(),'ILS'],['opening','money',null,0]],debts:()=>[['name','text',null,'','person'],['direction','select',[['lend',t('owed')],['borrow',t('owe')]],'lend'],['currency','select',curr(),'ILS'],['opening','money',null,0,'existingDebt'],['date','date',null,'','endDate'],['note','textarea']],budgets:()=>[['name','text'],['category','select',[['all',t('all')],...categories()],'all'],['currency','select',curr(),state.settings.base],['amount','money',null,'','limit'],['start','date',null,C.monthStart()],['end','date',null,C.monthEnd()]],goals:()=>[['name','text'],['currency','select',curr(),'ILS'],['amount','money',null,'','goalAmount'],['saved','money',null,0,'savedAmount'],['date','date',null,'','endDate'],['note','textarea']],recurring:()=>[['name','text'],['kind','select',['subscription','installment','bill','other'].map(k=>[k,t(k)]),'subscription','type'],['direction','select',[['plannedOut',t('plannedOut')],['plannedIn',t('plannedIn')]],'plannedOut'],['account','select',accs()],['category','select',categories(),'other'],['amount','money'],['frequency','select',['daily','weekly','monthly','yearly'].map(k=>[k,t(k)]),'monthly'],['date','date',null,today(),'next'],['count','number',null,0,'paymentCount']],assets:()=>[['name','text'],['kind','select',[['property',t('property')],['investment',t('investment')]],'property','type'],['currency','select',curr(),'ILS'],['purchase','money',null,0],['value','money'],['date','date',null,today()],['warranty','date'],['note','textarea']],wishlist:()=>[['name','text'],['currency','select',curr(),'ILS'],['amount','money'],['priority','select',['high','normal','low'].map(k=>[k,t(k)]),'normal'],['date','date'],['note','textarea']],projects:()=>[['name','text'],['note','textarea']],planned:()=>[['name','text'],['direction','select',[['plannedOut',t('plannedOut')],['plannedIn',t('plannedIn')]],'plannedOut'],['currency','select',curr(),'ILS'],['amount','money'],['date','date',null,today()],['note','textarea']],documents:()=>[['name','text'],['date','date',null,today()],['warranty','date'],['transaction','select',[['',t('none')],...state.transactions.map(x=>[x.id,`${x.date} · ${x.note||t(x.type)}`])]],['file','file'],['note','textarea']]};
function inputField([k,kind,opts,def='',label=k],v){const value=v??def;const id='f_'+k;return `<div class="field"><label for="${id}">${esc(t(label))}</label>${kind==='select'?`<select id="${id}" name="${k}">${opts.map(([v,l])=>opt(v,l,value)).join('')}</select>`:kind==='textarea'?`<textarea id="${id}" name="${k}">${esc(value)}</textarea>`:kind==='file'?`<input id="${id}" name="${k}" type="file" accept="image/*,application/pdf,text/plain"><small>${t('fileLimit')}</small>`:`<input id="${id}" name="${k}" type="${kind==='money'?'text':kind}" ${kind==='money'?'inputmode="decimal"':kind==='number'?'min="0" step="1"':''} value="${esc(value)}" ${k==='name'?'required':''}>`}</div>`}
function modal(title,fields,handler,extra='',after){dlg.innerHTML=`<form id="modalForm"><div class="row"><h2>${esc(t(title))}</h2><button type="button" data-do="close">×</button></div>${fields}${extra}<div class="actions"><button class="primary" type="submit">${t('save')}</button><button type="button" data-do="close">${t('cancel')}</button></div></form>`;if(!dlg.open)dlg.showModal();const form=$('modalForm');form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector('[type=submit]');btn.disabled=true;try{await handler(new FormData(form));dlg.close()}catch(e){notify(dict[e.message]?e.message:'error')}finally{btn.disabled=false}};after?.(form)}
const parseAmount=(x,c,zero=false)=>zero&&(!String(x).trim()||Number(x)===0)?0:C.minor(x,c);
function editRecord(key,id){const old=state[key].find(x=>x.id===id),f=defs[key]();const fields=f.map(a=>{let v=old?.[a[0]];if(a[1]==='money'&&v!==undefined)v=C.major(v,old.currency||state.accounts.find(x=>x.id===old.account)?.currency||state.settings.base);return inputField(a,v)}).join('');modal(old?'edit':'add',fields,async fd=>{const rec={...old,id:old?.id||C.uid()};for(const [k,kind] of f){if(kind!=='money'&&kind!=='file')rec[k]=kind==='number'?Number(fd.get(k)):String(fd.get(k)||'').trim()}const c=rec.currency||state.accounts.find(x=>x.id===rec.account)?.currency||state.settings.base;for(const [k,kind] of f)if(kind==='money')rec[k]=parseAmount(fd.get(k),c,['opening','saved','purchase','value'].includes(k));if(!rec.name)throw Error('error');if(key==='budgets'&&(!rec.start||!rec.end||rec.start>rec.end))throw Error('error');if(['recurring','planned'].includes(key)&&(!rec.date||!c))throw Error('error');if(key==='recurring'){if(!state.accounts.some(x=>x.id===rec.account))throw Error('invalid_transaction');rec.currency=c;rec.limited=rec.count>0;rec.active=true}if(key==='accounts'&&old&&old.currency!==rec.currency&&state.transactions.some(x=>x.account===id||x.to===id))throw Error('linked');if(key==='debts'&&old&&state.transactions.some(x=>x.debt===id)&&(old.direction!==rec.direction||old.currency!==rec.currency))throw Error('linked');if(key==='debts'&&C.debtRemaining(state,rec)<0)throw Error('overpayment');if(key==='goals'&&rec.saved>rec.amount)throw Error('overpayment');if(key==='documents'){const file=fd.get('file');if(file?.size){if(file.size>3*1024*1024)throw Error('fileTooBig');rec.attachment={name:file.name,type:file.type,data:b64(await file.arrayBuffer())}}}await commit(()=>{if(old)state[key][state[key].findIndex(x=>x.id===id)]=rec;else state[key].push(rec)},old?'update':'create',`${key}: ${rec.name}`)},(key==='goals'?`<p class="muted">${t('reserveNote')}</p>`:key==='assets'?`<p class="muted">${t('manualValue')}</p>`:'')+(old?button('delete',`delete:${key}:${id}`,'danger full'):'') )}
function quickChoices(k,opts,value,label=k,advanced=false){const valid=opts.some(([v])=>String(v)===String(value));const selected=valid?String(value):String(opts[0]?.[0]??'');const make=items=>items.map(([v,l],i)=>`<label class="tx-chip"><input type="radio" name="${esc(k)}" value="${esc(v)}" ${String(v)===selected?'checked':''}><span>${esc(l)}</span></label>`).join('');return `<fieldset class="tx-choice"><legend>${esc(t(label))}</legend><div class="tx-chips">${make(advanced?opts.slice(0,3):opts)}</div>${advanced?`<details class="tx-other" ${opts.slice(3).some(([v])=>String(v)===selected)?'open':''}><summary>${t('moreTypes')}</summary><div class="tx-chips">${make(opts.slice(3))}</div></details>`:''}</fieldset>`}
function txDialog(id,template){
 if(!state.accounts.length){notify('firstAccount');editRecord('accounts');return}
 const old=state.transactions.find(x=>x.id===id),x=old||template||C.txDefaults(state);
 const amount=inputField(['amount','money'],x.amount?C.major(x.amount,x.currency):'');
 const basic=quickChoices('type',txTypes.map(k=>[k,t(k)]),x.type||'expense','type',true)+quickChoices('account',accs(),x.account||state.accounts[0].id)+quickChoices('category',categories(),x.category||'other')+quickChoices('purpose',[['need',t('need')],['want',t('want')]],x.purpose||'need')+(state.projects.length?quickChoices('project',projects(),x.project||''):'<input type="hidden" name="project" value="">');
 const details=inputField(['date','date',null,today()],x.date||today())+inputField(['item','text'],x.item)+inputField(['note','textarea'],x.note)+`<div class="checkline"><input type="checkbox" id="templateCheck" name="template"><label for="templateCheck">${t('template')}</label></div>`;
 const fields=`<div class="tx-fast">${amount}${basic}<div id="txExtra"></div><details class="tx-other tx-details" ${old||x.item||x.note||(x.date&&x.date!==today())?'open':''}><summary>${t('quickMore')}</summary>${details}</details><small class="muted">${t('rememberHint')}</small></div>`;
 modal(old?'transactionEdit':'newTx',fields,async fd=>{
 const a=state.accounts.find(a=>a.id===fd.get('account'));if(!a)throw Error('invalid_transaction');
 const rec={id:old?.id||C.uid(),type:fd.get('type'),account:a.id,currency:a.currency,amount:C.minor(fd.get('amount'),a.currency),date:fd.get('date'),category:fd.get('category')||'other',purpose:fd.get('purpose')||'need',project:fd.get('project')||'',merchant:old?.merchant||template?.merchant||'',item:fd.get('item')||'',note:fd.get('note')||''};
 if(!rec.date)throw Error('error');if(rec.type==='transfer'){const target=state.accounts.find(a=>a.id===fd.get('to'));if(!target)throw Error('invalid_transfer');rec.to=target.id;rec.target=target.currency===a.currency?rec.amount:C.minor(fd.get('target'),target.currency)}
 if(['lend','borrow','repay','collect'].includes(rec.type))rec.debt=fd.get('debt');
 await commit(()=>{if(old)state.transactions=state.transactions.filter(t=>t.id!==old.id);const created=C.addTx(state,rec);if(old&&old.currency===rec.currency){created.rate=old.rate;created.baseRate=old.baseRate;created.baseCurrency=old.baseCurrency;if(old.rates)created.rates=old.rates;else delete created.rates}if(state.debts.some(d=>C.debtRemaining(state,d)<0))throw Error('overpayment');if(!old)C.rememberTx(state,rec);if(fd.get('template')){state.templates??=[];state.templates.push({...rec,id:C.uid()})}},old?'update':'create',rec.type+': '+rec.note)
 },old?button('delete',`delete:transactions:${old.id}`,'danger full'):'',form=>{
 form.classList.add('tx-form');form.querySelector('[type=submit]').textContent=t('quickSave');const amountField=form.elements.amount;amountField.required=true;amountField.placeholder='0.00';
 let lastTo=x.to||'',lastDebt=x.debt||'',lastTarget=x.target&&x.to&&state.accounts.find(z=>z.id===x.to)?C.major(x.target,state.accounts.find(z=>z.id===x.to).currency):'';
 const update=()=>{const fd=new FormData(form),type=fd.get('type'),a=state.accounts.find(a=>a.id===fd.get('account'));if(!a)return;const previousTo=fd.get('to');if(previousTo!==null)lastTo=previousTo;const previousDebt=fd.get('debt');if(previousDebt!==null)lastDebt=previousDebt;const previousTarget=fd.get('target');if(previousTarget!==null)lastTarget=previousTarget;let h='';if(type==='transfer'){const opts=accs().filter(z=>z[0]!==a.id);const selected=opts.some(z=>z[0]===lastTo)?lastTo:opts[0]?.[0];const target=state.accounts.find(z=>z.id===selected);h=opts.length?quickChoices('to',opts,selected,'chooseTarget')+(target.currency!==a.currency?inputField(['target','money'],lastTarget):''):empty()}if(['lend','borrow','repay','collect'].includes(type)){const dir=['lend','collect'].includes(type)?'lend':'borrow';const opts=state.debts.filter(d=>d.currency===a.currency&&d.direction===dir).map(d=>[d.id,d.name]);h=(opts.length?quickChoices('debt',opts,lastDebt,'chooseDebt'):empty())+button('add','new:debts','link')} $('txExtra').innerHTML=h};
 form.addEventListener('change',e=>{if(['type','account','to'].includes(e.target.name)){if(e.target.name==='to'){lastTarget='';const input=form.elements.target;if(input)input.value=''}update()}});update()
 })
}
function listRecord(key,x){let right='',description='',extra='';switch(key){case'debts':right=amt(C.debtRemaining(state,x),x.currency);description=t(x.direction==='lend'?'owed':'owe')+' · '+(x.date||'');extra=button('record',`debtpay:${x.id}`,'link');break;case'budgets':{const f=C.flow(state,x.start,x.end,y=>x.category==='all'||y.category===x.category);const used=f.expense*state.settings.rates[state.settings.base]/state.settings.rates[x.currency];right=money(used,x.currency)+' / '+amt(x.amount,x.currency);description=x.start+' → '+x.end;extra=bar(used,C.major(x.amount,x.currency));break}case'goals':right=amt(x.saved,x.currency)+' / '+amt(x.amount,x.currency);description=x.date||'';extra=bar(x.saved,x.amount);break;case'recurring':right=amt(x.amount,x.currency);description=`${t(x.frequency)} · ${x.date} · ${t(x.active===false?'completed':x.date<today()?'pastDue':'active')}${x.limited?' · '+x.count:''}`;extra=x.active===false?'':button('markPaid',`paid:${x.id}`,'link')+button('archive',`stop:${x.id}`,'link');break;case'assets':right=amt(x.value,x.currency);description=`${t(x.kind)} · ${t('loss')}: ${C.major(x.value-x.purchase,x.currency).toFixed(C.currencies[x.currency])} ${x.currency} ${x.warranty?' · '+t('warranty')+' '+x.warranty:''}`;break;case'wishlist':right=amt(x.amount,x.currency);description=t(x.priority)+' · '+(x.date||'');break;case'projects':{const f=C.flow(state,'','9999',y=>y.project===x.id);right=money(f.income-f.expense);description=`${t('income')} ${f.income.toFixed(2)} · ${t('expense')} ${f.expense.toFixed(2)}`;break}case'planned':right=amt(x.amount,x.currency);description=t(x.direction)+' · '+x.date+' · '+t(x.done?'completed':'active');extra=x.done?'':button('completed',`done:${x.id}`,'link');break;case'documents':description=x.date+' '+(x.warranty?t('warranty')+' '+x.warranty:'');extra=x.attachment?button('open',`file:${x.id}`,'link'):'';break}return `<div class="panel"><div class="row"><div><h3>${esc(x.name)}</h3><small>${esc(description)}</small></div><strong>${right}</strong></div>${x.note?`<p class="muted wrap">${esc(x.note)}</p>`:''}${extra}<div class="actions">${button('edit',`edit:${key}:${x.id}`)}</div></div>`}
function modulePage(key){const note=key==='goals'?'reserveNote':key==='assets'?'manualValue':key==='projects'?'projectNote':'';return `${note?`<p class="muted">${t(note)}</p>`:''}${button('add',`new:${key}`,'primary full')}<div class="section">${state[key].map(x=>listRecord(key,x)).join('')||empty()}</div>${key==='planned'?forecastPanel():''}`}
function forecastPanel(){const z=C.totals(state),items=dueItems(horizon),delta=items.reduce((a,x)=>a+(x.in?x.amount:-x.amount),0);return panel('forecast',`<label>${t('forecastDays')}</label><select id="horizon">${[7,30,90,365].map(n=>opt(n,n,horizon)).join('')}</select><div class="big">${money(z.cash+delta)}</div><p class="muted">${t('forecastNote')}</p>${items.slice(0,100).map(x=>row(esc(x.name),`${x.in?'+':'−'} ${money(x.amount)}`,x.date)).join('')||`<p class="muted">${t('noForecast')}</p>`}<hr style="border:0;border-top:1px solid var(--line)"><h3>${t('scenario')}</h3><p class="muted">${t('scenarioHint')}</p><input id="scenario" inputmode="decimal" placeholder="${t('amount')} (${state.settings.base})">${button('calculate','simulate','primary full')}<div id="scenarioResult"></div>`)}
function plan(){const keys=['budgets','goals','debts','recurring','planned','wishlist'];return `<div class="tabs">${keys.map(k=>button(k,`sub:${k}`,sub===k?'active':'')).join('')}</div>${modulePage(sub)}`}
function more(){return `<div class="panel">${['reports','assets','projects','documents','settings','backup','audit'].map(k=>row(t(k),button('open',`nav:${k}`,'link'))).join('')}</div><p class="muted">${t('privacy')}</p>`}
function reports(){const f=C.flow(state,report.start,report.end),groups={};for(const x of state.transactions.filter(x=>x.date>=report.start&&x.date<=report.end&&['expense','refund'].includes(x.type)))groups[x.category]=(groups[x.category]||0)+(x.type==='refund'?-1:1)*C.historic(state,x);const by=Object.entries(groups).sort((a,b)=>b[1]-a[1]);const essentials=C.flow(state,report.start,report.end,x=>x.purpose==='need').expense,wants=C.flow(state,report.start,report.end,x=>x.purpose==='want').expense;const prevDate=new Date();prevDate.setDate(1);prevDate.setMonth(prevDate.getMonth()-1);const pd=`${prevDate.getFullYear()}-${String(prevDate.getMonth()+1).padStart(2,'0')}-01`,prev=C.flow(state,C.monthStart(pd),C.monthEnd(pd));return `<div class="panel"><div class="split"><div><label>${t('start')}</label><input type="date" id="reportStart" value="${report.start}"></div><div><label>${t('end')}</label><input type="date" id="reportEnd" value="${report.end}"></div></div><div class="actions report-presets">${['last7','last30','monthToDate','thisYear','allTime'].map(k=>button(k,'reportPreset:'+k)).join('')}</div>${button('filter','reportFilter','primary full')}</div>${!state.settings.ratesConfirmed?'<p class="muted notice">'+t('baseNote')+'</p>':''}<div class="grid">${metric('income',f.income)}${metric('expense',f.expense)}${metric('profit',f.income-f.expense)}${metric('netCurrent',C.totals(state).net)}</div><div class="section">${currencyPanel(report.start,report.end,true)}${panel('savingRate',f.income>0?esc(((f.income-f.expense)/f.income*100).toFixed(1))+'%':'—')}${trendPanel()}<p class="muted">${t('fxHistoryNote')}</p>${panel('categoryBreakdown',by.map(([k,v])=>`<div class="chartrow"><small>${esc(cat(k))}</small>${bar(v,Math.max(1,...by.map(x=>x[1])))}${money(v)}</div>`).join('')||empty())}${panel('essential',row(t('need'),money(essentials))+row(t('want'),money(wants)))}${panel('monthCompare',row(t('month'),money(C.flow(state,C.monthStart(),C.monthEnd()).expense))+row(t('previous'),money(prev.expense)))}${panel('priceHistory',state.transactions.filter(x=>x.item&&x.type==='expense').sort((a,b)=>b.date.localeCompare(a.date)).map(x=>row(esc(x.item),amt(x.amount,x.currency),`${esc(x.merchant||'')} · ${x.date}`)).join('')||empty())}${button('csv','csv','full')}${button('print','print','full')}</div>`}
function settings(){const s=state.settings;return `<div class="panel stack"><label>${t('language')}</label><select id="lang">${opt('ar','العربية',s.lang)}${opt('en','English',s.lang)}</select><label>${t('theme')}</label><select id="theme">${opt('dark',t('dark'),s.theme)}${opt('light',t('light'),s.theme)}</select><label>${t('base')}</label><select id="base">${curr().map(([v,l])=>opt(v,l,s.base)).join('')}</select><label>${t('emergency')} (${s.base})</label><input id="emergency" inputmode="decimal" value="${C.major(s.emergency,s.base)}">${button('save','saveSettings','primary')}</div>${panel('rates',`<p class="muted">${t('ratesNote')}</p>${Object.keys(C.currencies).filter(c=>c!=='ILS').map(c=>`<label>${t(c)}</label><input id="rate_${c}" inputmode="decimal" value="${s.rates[c]}">`).join('')}${button('confirmRates','rates','primary full')}`)}${panel('customCategories',state.categories.map(x=>row(esc(x.name),button('delete',`delete:categories:${x.id}`,'danger link'))).join('')+`<input id="newCategory" placeholder="${t('newCategory')}">${button('add','category','full')}`)}${panel('lock',`<p class="muted">${t('securityNote')}</p>${passKey?button('lockNow','lockNow','full')+button('removeLock','removeLock','full'):button('setLock','setLock','full')}`)}${panel('backup',button('open','nav:backup','full'))}${panel('appVersion',row('Finance OS','v'+APP_VERSION)+button('checkUpdates','checkUpdates','primary full'))}<p class="muted">${t('installHint')}</p>`}
function backup(){return panel('backup',`<p>${t('backupHint')}</p><p class="muted">${t('backupWarning')}</p><label>${t('password')}</label><input id="backupPassword" type="password" autocomplete="new-password"><div class="actions">${button('export','export','primary')}</div><label>${t('import')}</label><input id="backupFile" type="file" accept=".json,application/json"><div class="actions">${button('import','import')}</div><p class="muted">${t('lastBackup')}: ${esc(state.settings.lastBackup||t('never'))}</p>${button('persist','persist','full')}`)}
function render(){if(!state)return;uiLang=state.settings.lang;document.documentElement.lang=uiLang;document.documentElement.dir=uiLang==='ar'?'rtl':'ltr';document.body.classList.toggle('light',state.settings.theme==='light');const content=page==='home'?home():page==='accounts'?accountsPage():page==='activity'?activity():page==='plan'?plan():page==='more'?more():page==='reports'?reports():page==='settings'?settings():page==='backup'?backup():page==='audit'?panel('audit',state.audit.map(x=>row(t(x.action),esc(x.detail),x.date.slice(0,16).replace('T',' '))).join('')||empty()):modulePage(page);app.innerHTML=`<header><div><small>FINANCE OS · v${APP_VERSION} · ${t('local')}</small><h1>${t(page)}</h1></div>${button('settings','nav:settings','link')}</header>${content}${nav()}`;if($('lang'))$('lang').onchange=()=>commit(()=>{state.settings.lang=$('lang').value},'update','language').catch(()=>{});if($('horizon'))$('horizon').onchange=()=>{horizon=Number($('horizon').value);render()}}
function downloadFile(filename,blob){const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
function lockScreen(){state=null;document.documentElement.dir=uiLang==='ar'?'rtl':'ltr';app.innerHTML=`<div class="lock"><form id="unlockForm" class="panel stack"><h1>Finance OS</h1><p>${t('unlockHint')}</p><input id="unlockPassword" type="password" required autocomplete="current-password" placeholder="${t('password')}"><button class="primary">${t('unlock')}</button></form></div>`;$('unlockForm').onsubmit=async e=>{e.preventDefault();try{salt=un64(vault.salt);passKey=await derive($('unlockPassword').value,salt);state=C.migrate(await unseal(vault,passKey));render()}catch(e){passKey=null;notify('wrongPassword')}}}
function validBackup(x){return x&&x.version===1&&x.settings&&['accounts','transactions','debts','budgets','goals','recurring','assets','wishlist','projects','planned','documents','audit','categories'].every(k=>Array.isArray(x[k]))&&Object.keys(C.currencies).every(k=>Number.isFinite(x.settings.rates?.[k])&&x.settings.rates[k]>0)&&['ar','en'].includes(x.settings.lang)&&Object.hasOwn(C.currencies,x.settings.base)&&x.accounts.every(a=>Object.hasOwn(C.currencies,a.currency)&&Number.isSafeInteger(a.opening))&&x.transactions.every(a=>Object.hasOwn(C.currencies,a.currency)&&Number.isSafeInteger(a.amount)&&a.amount>0&&x.accounts.some(b=>b.id===a.account))}
async function act(cmd){const [a,b,c]=cmd.split(':');switch(a){case'checkUpdates':await checkUpdates(true);break;case'nav':page=b;render();window.scrollTo(0,0);break;case'sub':sub=b;render();break;case'close':dlg.close();break;case'new':editRecord(b);break;case'edit':editRecord(b,c);break;case'tx':txDialog(b);break;case'template':txDialog(null,{...state.templates.find(x=>x.id===b),date:today()});break;case'filter':filter={search:$('search').value,type:$('typeFilter').value,start:$('filterStart').value,end:$('filterEnd').value};render();break;case'reportPreset':{const end=today(),d=new Date();if(b==='last7'||b==='last30'){d.setDate(d.getDate()-(b==='last7'?6:29));report={start:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),end}}else report={start:b==='allTime'?'':b==='thisYear'?end.slice(0,4)+'-01-01':C.monthStart(),end};render();break}case'reportFilter':report={start:$('reportStart').value||'',end:$('reportEnd').value||'9999'};render();break;case'delete':{if(!confirm(t('confirmDelete')))break;if(b==='accounts'&&(state.transactions.some(x=>x.account===c||x.to===c)||state.recurring.some(x=>x.account===c)))throw Error('linked');if(b==='debts'&&state.transactions.some(x=>x.debt===c))throw Error('linked');if(b==='projects'&&state.transactions.some(x=>x.project===c))throw Error('linked');if(b==='categories'&&state.transactions.some(x=>x.category===c))throw Error('linked');await commit(()=>{state[b]=state[b].filter(x=>x.id!==c);if(b==='transactions')state.documents.forEach(x=>{if(x.transaction===c)x.transaction=''});if(state.debts.some(d=>C.debtRemaining(state,d)<0))throw Error('overpayment')},'remove',b);if(dlg.open)dlg.close();break}case'reconcile':{const ac=state.accounts.find(x=>x.id===b);modal('reconcile',inputField(['actual','money',null,C.major(C.balance(state,b),ac.currency),'actualBalance']),async fd=>{const raw=String(fd.get('actual')).trim(),v=raw.startsWith('-')?-parseAmount(raw.slice(1),ac.currency,true):parseAmount(raw,ac.currency,true),diff=v-C.balance(state,b);if(!diff){notify('noChange');return}await commit(()=>C.addTx(state,{type:diff>0?'adjustUp':'adjustDown',account:b,currency:ac.currency,amount:Math.abs(diff),date:today(),category:'other',note:t('reconcile')}),'create','reconciliation')},`<p class="muted">${t('reconcileNote')}</p>`);break}case'debtpay':{const d=state.debts.find(x=>x.id===b),ac=state.accounts.find(x=>x.currency===d.currency);if(!ac){notify('firstAccount');break}txDialog(null,{type:d.direction==='lend'?'collect':'repay',account:ac.id,currency:d.currency,debt:d.id});break}case'paid':{const x=state.recurring.find(x=>x.id===b);if(!confirm(t('markPaid')))break;await commit(()=>{C.addTx(state,{type:x.direction==='plannedIn'?'income':'expense',account:x.account,currency:x.currency,amount:x.amount,date:today(),category:x.category,note:x.name});x.date=C.nextDate(x.date,x.frequency);if(x.limited&&--x.count===0)x.active=false},'create',x.name);break}case'stop':await commit(()=>{state.recurring.find(x=>x.id===b).active=false},'update','recurring');break;case'done':await commit(()=>{state.planned.find(x=>x.id===b).done=true},'update','planned');break;case'simulate':{const cost=Number($('scenario').value);if(!Number.isFinite(cost)||cost<0)throw Error('invalid_amount');const v=C.totals(state).available-dueItems(horizon).filter(x=>!x.in).reduce((a,x)=>a+x.amount,0)-cost;$('scenarioResult').innerHTML=`<p>${t('safeAvailable')}: <strong class="${v<0?'negative':'positive'}">${money(v)}</strong></p>`;break}case'saveSettings':{const old=state.settings.base,base=$('base').value,em=parseAmount($('emergency').value,old,true),theme=$('theme').value;await commit(()=>{state.settings.theme=theme;state.settings.base=base;state.settings.emergency=Math.round(C.major(em,old)*state.settings.rates[old]/state.settings.rates[base]*10**C.currencies[base])},'update','settings');break}case'rates':{const r={ILS:1};for(const k of Object.keys(C.currencies).filter(x=>x!=='ILS')){r[k]=Number($('rate_'+k).value);if(!Number.isFinite(r[k])||r[k]<=0)throw Error('invalid_amount')}await commit(()=>{state.settings.rates=r;state.settings.ratesConfirmed=true},'update','FX');break}case'category':{const n=$('newCategory').value.trim();if(!n)throw Error('error');await commit(()=>state.categories.push({id:C.uid(),name:n}),'create',n);break}case'file':{const f=state.documents.find(x=>x.id===b).attachment;downloadFile(f.name,new Blob([un64(f.data)],{type:f.type}));break}case'csv':{const csvCell=x=>'"'+String(x??'').replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"';const lines=[['date','type','account','currency','amount','category','note','merchant','item'],...state.transactions.map(x=>[x.date,x.type,name(state.accounts,x.account),x.currency,C.major(x.amount,x.currency),cat(x.category),x.note,x.merchant,x.item])].map(x=>x.map(csvCell).join(',')).join('\r\n');downloadFile('finance-transactions.csv',new Blob(['\ufeff',lines],{type:'text/csv;charset=utf-8'}));break}case'print':window.print();break;case'persist':notify(await navigator.storage?.persist?.()?'persistOK':'persistNo');break;case'export':{const p=$('backupPassword').value;if(p.length<8)throw Error('newPassword');const sl=crypto.getRandomValues(new Uint8Array(16)),k=await derive(p,sl),v=await seal(state,k,sl);downloadFile(`finance-backup-${today()}.json`,new Blob([JSON.stringify(v)],{type:'application/json'}));await commit(()=>{state.settings.lastBackup=today()},'update','backup export');break}case'import':{const f=$('backupFile').files[0],p=$('backupPassword').value;if(!f||!p)throw Error('error');if(!confirm(t('restoreConfirm')))break;let x;try{const v=JSON.parse(await f.text());if(v.format!=='finance-os-encrypted-v1')throw Error();x=await unseal(v,await derive(p,un64(v.salt)))}catch(e){throw Error('wrongPassword')}x=C.migrate(x);if(!validBackup(x))throw Error('restoreInvalid');await commit(()=>{state=x},'update','backup restore');break}case'setLock':modal('setLock',inputField(['password','password',null,'','newPassword'])+inputField(['repeat','password',null,'','confirmPassword']),async fd=>{const p=fd.get('password');if(p.length<8)throw Error('newPassword');if(p!==fd.get('repeat'))throw Error('mismatch');salt=crypto.getRandomValues(new Uint8Array(16));passKey=await derive(p,salt);await persist();render();notify('saved')},`<p class="muted">${t('passHint')}</p>`);break;case'lockNow':await saving;vault=await dbGet('vault');passKey=null;lockScreen();break;case'removeLock':if(confirm(t('removeLock'))){passKey=null;salt=null;await persist();render()}break}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b)return;e.preventDefault();act(b.dataset.do).catch(e=>notify(dict[e.message]?e.message:'error'))});(async()=>{try{db=await openDB();removeLegacyDB();vault=await dbGet('vault');if(vault?.format==='finance-os-encrypted-v1'){uiLang=vault.lang==='en'?'en':'ar';lockScreen()}else{state=C.migrate(vault?.plain||C.init());render()}setupUpdates().catch(e=>console.warn('Update setup failed',e))}catch(e){app.innerHTML='<p>Storage unavailable. Open the app via HTTPS or localhost.</p>';console.error(e)}})();
