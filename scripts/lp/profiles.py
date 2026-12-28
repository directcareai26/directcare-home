# -*- coding: utf-8 -*-
# Ad landing pages written for ONE customer profile each (2026-12-28). a1 = hair.
# a2 (MENO below) was replaced by the hand-edited lp/a4 on 2026-12-28 (owner); /lp/a2 redirects there in
# vercel.json. MENO is kept for its reviewed copy only and is no longer written. a3 = TRT, also hand-edited.
#
# funnels.py = one page per product angle. This file = one page per customer. Edit HERE, never the HTML.
# Design: owner-reviewed Figma file "ICP Landing Pages - FH1 v3 + HRT" (Pxm5UP8TkD96CQKn04QVdx).
#
# Every rule in the funnels.py header applies (GTM + first-party dc-heat only, no drug names, no doses), plus:
#   - The URL, <title>, description, image names and dataLayer values are CONDITION-NEUTRAL. Analytics
#     receives all of them. Never put the profile, the condition or the form id in any of them.
#   - No canonical tag: it would name the condition, and these pages are noindex anyway.
#   - The symptom tiles are links, not buttons: dc-heat.js records a button's text but only a link's path.
#     data-heat-quiet makes dc-heat.js log the block's centre and no text, so position cannot reveal it either.
#     All four send the same event, so the answer a visitor taps is never sent anywhere.
#   - Payment is taken at the END of the intake, after a plan is chosen and BEFORE clinician review (owner
#     2026-12-28 + refund-policy.html). Ruled out in the intake = pays nothing; declined by the clinician =
#     full refund. Never write "you only pay if a clinician prescribes".
#   - Topic wording, never "you have X". No testimonials, outcome promises, before/after pictures, or two
#     programs sold together. The Tellescope forms cannot be changed; the page copy has to fit them.
#   - No clinician or review section unless a clinician agrees or approved reviews exist (owner 2026-12-28).
#
#   python3 scripts/lp/profiles.py            # writes lp/a1/index.html
#   python3 scripts/lp/profiles.py --check    # fails if the HTML on disk differs from this file

import html
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import funnels as F  # noqa: E402

e = html.escape
ADDRESS = 'DirectCare AI, 1489 W. Palmetto Park Road, Suite 500, Boca Raton, FL 33486'

# ==================================================================== COPY ==
TRUST = ['LegitScript certified', 'US-licensed clinicians', 'Private online evaluation', 'Free, plain shipping']
COMP = 'Compounded medications are not FDA-approved and have not been evaluated by the FDA for safety, effectiveness or quality. Prescription products require an online consultation; a US-licensed clinician decides whether treatment is appropriate for you, and not every protocol is appropriate for every patient. Not available in all states. Individual results vary.'

HAIR = dict(code='a1', other='a4', product='hair-loss-women', hero='hair-1', heropos='50% 50%', hero2='bottles',
  h1='Prescription hair care for midlife thinning.',
  sub='A wider part. A smaller ponytail. Tell a clinician licensed in your state what has changed, and find out whether treatment fits.',
  price='From $59 a month on the 24-week plan, $354 up front. Free to see if you qualify.', q='What are you noticing?',
  opts=['Wider part', 'Smaller ponytail', 'More shedding', 'Not sure'],
  askfine='Tap one to start. Less than 5 minutes.', trust=TRUST,
  prodpic='bottles', prodh='What’s in the plan',
  prod=[('A prescription scalp solution', 'A liquid you apply where hair is thinning, compounded for you by a licensed US pharmacy if a clinician prescribes it. It contains no estrogen or testosterone. Compounded medications are not FDA-approved, and the FDA has not reviewed them for safety, effectiveness or quality.'),
        ('Simple to use', 'Part your hair, apply it to the scalp, let it dry and wash your hands. Your clinician sets how much and how often.'),
        ('Another option, if it fits better', 'A clinician may recommend a foam or tablet instead. The price is the same.'),
        ('Clinician care', 'Questions and changes to your plan go to your clinician. It’s part of the price.'),
        ('Free shipping', 'Every order arrives in plain, unmarked packaging.')],
  storypic='hair-2', storypos='50% 30%', pull='“Has your part always been this wide?”', storyh='Often it’s the stylist who notices first.',
  story=['Then it’s the bathroom light, and scalp showing where it didn’t before. The hair tie that went around twice now takes a third loop.',
         'Thinning around perimenopause can come from hormones, family pattern, low iron or thyroid problems. They can look alike, which is why a clinician asks before choosing anything.'],
  steps=[('Answer a few questions', 'What’s changed, your health history and any medicines you take.'),
         ('A clinician reviews them', 'Licensed in your state, usually within 24 hours.'),
         ('Treatment ships if it fits', 'If it’s prescribed, it comes to your door. If the clinician decides it isn’t right for you, you get a full refund.')],
  objh='Vitamins and shampoos didn’t do it.', objp='Supplements mostly help when something is low. Without a shortage, there may be little for them to fix.',
  cmp=[('From the shelf', 'With a clinician'), ('Nobody asks why your hair is thinning', 'Your history is read before anything is chosen'),
       ('One bottle for every kind of thinning', 'A prescription, only if it fits you'), ('You pay, right product or not', 'You pay only if you qualify and choose a plan')],
  cant='What we can’t promise is a result. Treatment takes months, doesn’t work for everyone, and generally has to continue to keep any improvement.',
  priceh='The price, up front', pricep='Hair grows slowly, so 12 weeks is a more useful first look than four.',
  incl=['Your prescription supply', 'Clinician care', 'Free shipping', 'No membership fee'],
  plans=[('4-week plan', 'Billed every 4 weeks', '$65/mo', 0, ''), ('12-week plan', 'Paid as $186, save $9', '$62/mo', 1, 'Suggested start'), ('24-week plan', 'Paid as $354, save $36', '$59/mo', 0, '')],
  pricefine='You pay only after you finish the intake and choose a plan. If the clinician then decides it isn’t right for you, you get a full refund. Optional bloodwork, including iron, thyroid and hormone levels, is $196. You can start without it. Plans renew automatically at the same price and schedule until you cancel. To cancel, email contact@directcareai.com or call 888-298-6718 at least 72 hours before your next billing date.',
  nofith='It’s not a fit if',
  nofit=['Hair is coming out in patches, or your scalp is painful or scarred. Please see a dermatologist in person.', 'You’re having chemotherapy', 'You’re pregnant, breastfeeding or trying to conceive', 'You’re under 18'],
  faq=[('Can perimenopause cause hair thinning?', 'It can play a part. Estrogen falls around this time, and that can affect hair. Family pattern, low iron and thyroid problems can look similar, so it’s worth having a clinician review.'),
       ('Does the treatment contain hormones?', 'The scalp solution contains no estrogen or testosterone. It does include a corticosteroid, a type of steroid used to calm the scalp. The clinician decides which treatment, if any, is appropriate.'),
       ('How long before I’d know if it’s working?', 'Think in months, not weeks. Some people shed more in the first few weeks. Results vary and aren’t guaranteed.'),
       ('Do I need the bloodwork?', 'No, it’s optional and costs $196. It can help when the cause isn’t clear.'),
       ('Will this treat hot flashes or poor sleep?', 'No. This evaluation is about hair. Tell the clinician about those symptoms anyway. Menopause care is a separate evaluation.'),
       ('What if I don’t qualify?', 'If your answers rule it out, you pay nothing. If you’ve chosen a plan and the clinician then decides it isn’t right for you, you get a full refund. Optional bloodwork is charged separately.')],
  intakep='Less than 5 minutes. A clinician licensed in your state reviews your answers. You pay nothing unless you qualify and choose a plan.', link=('Also having hot flashes or trouble sleeping?', 'See menopause care'),
  lastq='So, what are you noticing?', st='From $59/mo',
  foot=[COMP + ' Regrowth takes months, varies from person to person, and is not guaranteed; treatment generally has to be continued to maintain any result. Some hair-loss treatments can seriously harm a developing baby and must not be used if you are pregnant, may become pregnant, or are breastfeeding. Photos are for illustration only and do not show patients.'])

MENO = dict(code='a2', other='a1', product='hrt', hero='portrait-1', heropos='60% 20%', hero2='',
  h1='Treatment for perimenopause and menopause.',
  sub='Prescription care for hot flashes and other menopause symptoms. Tell a clinician licensed in your state what has changed, and find out which options fit.',
  price='From $178 every 12 weeks, about $59 every 4 weeks. Free to see if you qualify.', q='What’s bothering you most?',
  opts=['Hot flashes', 'Broken sleep', 'Brain fog', 'Not sure'],
  askfine='Tap one to start. Less than 5 minutes.', trust=TRUST,
  prodpic='',
  prodh='Three ways to treat it', prodnote='All are compounded for you by a licensed US pharmacy. Compounded medications are not FDA-approved, and the FDA has not reviewed them for safety, effectiveness or quality.',
  prod=[('Patch, cream or gel', 'Used on the skin or locally.'),
        ('By mouth', 'A daily pill, for anyone who would rather not wear a patch.'),
        ('Without hormones', 'For women who can’t take hormones, or would rather not.')],
  storypic='portrait-2', storypos='50% 25%', pull='“Your labs look normal.”', storyh='And still awake at 3 a.m.',
  story=['The word that won’t come in a meeting. The short fuse. Sheets changed twice in a week. Periods that arrive early, late or not at all.',
         'In perimenopause, hormone levels can move from day to day, so one normal result doesn’t settle the question. It often starts in the 40s. A clinician looks at the pattern, not just the number.'],
  steps=[('Answer a few questions', 'Your symptoms, your periods, your health and family history.'),
         ('A clinician reviews them', 'Licensed in your state, usually within 24 hours.'),
         ('Treatment ships if it fits', 'If it’s prescribed, it comes to your door. If the clinician decides it isn’t right for you, you get a full refund.')],
  objh='Still thinking about the 2002 headlines?', objp='They came from a study where most of the women were 60 or older. Researchers have looked again since, and the risk isn’t the same for everyone.',
  cmp=[('What the headlines said', 'What a clinician checks'), ('One warning for all women', 'Your age, and how long since your last period'),
       ('One kind of hormone pill', 'Which hormone, and pill or skin'), ('No mention of your history', 'Clots, stroke, heart, liver and cancer history')],
  cant='Hormone therapy does carry risks, including blood clots, stroke and some cancers. For some women the right answer is no, or a non-hormonal option.',
  priceh='The price, up front', pricep='A clinician recommends the route. You see the price of each one before you start.',
  incl=['Your prescription supply', 'Clinician care and messaging', 'Free shipping', 'No membership fee'],
  plans=[('Without hormones', 'Every 12 weeks, about $59 every 4 weeks', '$178', 0, ''), ('Hormones by mouth', 'Every 12 weeks, about $66 every 4 weeks', '$199', 0, ''), ('Patch, cream or gel', 'Every 12 weeks, about $90 every 4 weeks', '$269', 0, '')],
  pricefine='The price shown is the full charge, billed every 12 weeks (84 days). Plans renew automatically at the same price and schedule until you cancel. To cancel, email contact@directcareai.com or call 888-298-6718 at least 72 hours before your next billing date. You pay only after you finish the intake and choose a plan. If the clinician then decides it isn’t right for you, you get a full refund. Optional bloodwork is $196.',
  nofith='Hormones may not be right if',
  nofit=['You have or had breast cancer or another hormone-sensitive cancer', 'You’ve had a blood clot, stroke or heart attack, or have heart disease', 'You have active liver disease', 'You have vaginal bleeding nobody has explained. Please get that checked in person first.', 'You’re pregnant or could be'],
  nofitend='Tell the clinician if any of these apply. A non-hormonal option may still be possible.',
  faq=[('Am I too young for perimenopause?', 'It often begins in the 40s, and sometimes earlier. Changing periods along with poor sleep, mood changes or hot flashes are worth raising with a clinician.'),
       ('Is hormone therapy safe?', 'It depends on your age, how long since your last period, and your history. For many healthy women under 60, or within 10 years of menopause, guidelines say benefits can outweigh risks. A clinician checks yours first.'),
       ('Do I need bloodwork?', 'Not always. Many women are assessed on symptoms and history. An optional panel is $196, and a clinician may recommend it.'),
       ('What if I still have a uterus?', 'Estrogen on its own can thicken the lining of the uterus. Your clinician decides whether you also need a second hormone to protect it. If you do, it’s included in the price, whether you take hormones by mouth or use the patch, cream or gel.'),
       ('Will this treat weight gain or hair thinning?', 'This evaluation is about menopause symptoms. Weight and hair care are separate evaluations, one at a time.'),
       ('What if I don’t qualify?', 'If your answers rule it out, you pay nothing. If you’ve chosen a plan and the clinician then decides it isn’t right for you, you get a full refund. Optional bloodwork is charged separately.')],
  intakep='Less than 5 minutes. A clinician licensed in your state reviews your answers. You pay nothing unless you qualify and choose a plan.', link=('Mostly here about thinning hair?', 'See hair care'),
  lastq='So, what’s bothering you most?', st='$178 / 12 weeks',
  foot=[COMP + ' Hormone therapy carries risks, including for women with a history of certain cancers, blood clots, stroke or liver disease, and is not appropriate for everyone. Discuss your full history with your clinician. Photos are for illustration only and do not show patients.'])

# ==================================================================== PAGE ==
CSS = """
@font-face{font-family:Geist;src:url(/lp/assets/geist.woff2) format('woff2');font-weight:400 900;font-display:swap}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{font-family:Geist,-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;font-size:17px;line-height:26px;color:#1A0D24;background:#fff;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%}
a{color:inherit}
:focus-visible{outline:3px solid #1A0D24;outline-offset:3px}
.ask :focus-visible,.intake :focus-visible{outline-color:#fff}
h1{font-weight:700;font-size:41px;line-height:43px;letter-spacing:-1.4px;text-wrap:balance}
h2{font-weight:700;font-size:34px;line-height:38px;letter-spacing:-1px;text-wrap:balance}
h3{font-weight:600;font-size:20px;line-height:26px;letter-spacing:-.2px}
.mut{color:#5B4F66}.big{font-size:18px;line-height:27px}.small{font-size:16px;line-height:24px}
.col{display:flex;flex-direction:column}
.head,.hero,.trust,.sec,.foot{padding-left:max(20px,calc((100% - 1200px)/2));padding-right:max(20px,calc((100% - 1200px)/2))}
.sec{display:flex;flex-direction:column;gap:28px;padding-top:60px;padding-bottom:60px}
.tint{background:#F6F0FA}
.btn{display:flex;align-items:center;justify-content:center;min-height:56px;padding:0 26px;border-radius:12px;background:#853FAC;color:#fff;font-weight:600;font-size:18px;line-height:24px;white-space:nowrap;text-decoration:none}
.btn:hover{background:#6F3192}
.head{display:flex;align-items:center;justify-content:space-between;height:64px}
.head img{height:30px;width:auto}
.head .btn{min-height:44px;padding:0 18px;font-size:16px;border-radius:10px}
.cap{position:absolute;left:8px;max-width:calc(100% - 16px);bottom:8px;background:#fff;color:#1A0D24;font-size:12px;line-height:16px;font-weight:500;padding:3px 7px;border-radius:5px}
.shot{position:relative;overflow:hidden}
.shot img{width:100%;height:100%;object-fit:cover}
.pic{border-radius:14px}
.hero{display:flex;flex-direction:column;padding-left:0;padding-right:0}
.pics{order:-1;display:flex;gap:4px;height:196px}
.pics .a{flex:1}.pics .b{width:34%;flex:none}
.hero-l{display:flex;flex-direction:column}
.hero-txt{display:flex;flex-direction:column;gap:12px;padding:22px 20px 20px}
.hero-txt .sub{display:none}
.price{font-weight:600;font-size:18px;line-height:26px}
.ask{display:flex;flex-direction:column;gap:14px;background:#853FAC;color:#fff;padding:22px 20px 20px}
.ask .q{font-weight:700;font-size:25px;line-height:30px;letter-spacing:-.4px}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.opt{display:flex;align-items:center;min-height:60px;padding:8px 14px;background:#fff;color:#1A0D24;border-radius:10px;font-weight:600;font-size:17px;line-height:21px;text-decoration:none}
.opt:hover{background:#F6F0FA}
.ask .fine{font-size:16px;line-height:22px}
.trust{display:flex;flex-direction:column;gap:12px;padding-top:26px}
.tick{display:flex;gap:10px;align-items:flex-start}.tick svg{flex:none;margin-top:3px}
ul{list-style:none}
.list{display:flex;flex-direction:column}
.li{display:flex;flex-direction:column;gap:4px;padding:18px 0;border-top:1px solid #DCCFE6}
.pull{font-weight:700;font-size:38px;line-height:42px;letter-spacing:-1.2px;color:#853FAC;text-wrap:balance}
.step{display:flex;gap:16px;align-items:flex-start}
.num{flex:none;font-weight:700;font-size:44px;line-height:44px;width:36px;color:#853FAC;letter-spacing:-1px}
.tbl{width:100%;border-collapse:separate;border-spacing:0;border-radius:14px;overflow:hidden;border:1px solid #DCCFE6;background:#fff;table-layout:fixed;text-align:left}
.tbl td,.tbl th{padding:16px 14px;font-size:16px;line-height:23px;vertical-align:top;font-weight:400}
.tbl th{font-weight:700;font-size:17px}
.tbl tbody td{border-top:1px solid #DCCFE6}
.tbl .us{background:#853FAC;color:#fff}.tbl td.us{font-weight:500}
.plan{display:flex;align-items:center;gap:10px;padding:18px 14px;border:1px solid #CDBBDB;border-radius:14px;background:#fff}
.plan.on{border:2px solid #853FAC;padding:17px 13px}
.plan .t{flex:1;display:flex;flex-direction:column;gap:2px}
.plan .n{font-weight:600;font-size:18px;line-height:24px}.plan .s{font-size:16px;line-height:22px;color:#5B4F66}
.amt{font-weight:700;font-size:25px;line-height:30px;letter-spacing:-.8px;white-space:nowrap}
.sug{font-weight:600;font-size:16px;line-height:22px;color:#853FAC}
.faq{border-bottom:1px solid #DCCFE6}
.qa{border-top:1px solid #DCCFE6}
.qa summary{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:18px 0;font-weight:600;font-size:18px;line-height:24px;cursor:pointer;list-style:none}
.qa summary::-webkit-details-marker{display:none}
.qa summary svg{flex:none}.qa[open] .v{display:none}
.qa p{padding:0 0 18px;margin-top:-8px}
.two,.three{display:flex;flex-direction:column;gap:28px}
.story .shot{order:-1}
.intake{background:#853FAC;color:#fff;scroll-margin-top:0}
.stack{display:flex;flex-direction:column;gap:28px;width:100%;max-width:720px;margin:0 auto}
/* height comes from Tellescope's postMessage; this is only the fallback before it arrives */
#intake{border:0;width:100%;height:1100px;background:#fff;border-radius:14px;display:block}
.foot{display:flex;flex-direction:column;gap:18px;padding-top:40px;padding-bottom:40px;background:#F6F0FA;color:#4A3E55;font-size:16px;line-height:24px}
.foot img{height:28px;width:auto;align-self:flex-start}
.sticky{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #DCCFE6;transform:translateY(110%);visibility:hidden;transition:transform .25s ease,visibility .25s}
.sticky.show{transform:none;visibility:visible}
.sticky .btn{min-height:50px;padding:0 18px;font-size:17px}
.sticky b{display:block;font-weight:700;font-size:18px;line-height:24px}
@media(min-width:600px) and (max-width:959px){.pics{height:320px}.sec .shot{height:380px!important}}
@media(min-width:960px){
body{font-size:18px;line-height:28px}
h1{font-size:clamp(52px,5.3vw,76px);line-height:1.03;letter-spacing:-.04em}
h2{font-size:clamp(40px,3.7vw,52px);line-height:1.08;letter-spacing:-.035em}
h3{font-size:22px;line-height:30px}.big{font-size:20px;line-height:31px}
.head,.hero,.trust,.sec,.foot{padding-left:max(40px,calc((100% - 1200px)/2));padding-right:max(40px,calc((100% - 1200px)/2))}
.head{height:84px}.head img{height:38px}.head .btn{min-height:48px;font-size:17px;padding:0 24px}
.hero{flex-direction:row;gap:56px;padding-top:28px;padding-bottom:72px;align-items:stretch}
.hero-l{flex:640 1 0;gap:28px;justify-content:center}
.hero-txt{padding:0;gap:18px}.hero-txt .sub{display:block}.price{font-size:22px;line-height:30px}
.pics{order:0;flex:504 1 0;height:auto;min-height:680px;flex-direction:column;gap:12px}
.pics .a,.pics .b{border-radius:18px;width:auto;min-height:0}.pics .a{flex:1}.pics .b{height:210px}
.pics .shot img{position:absolute;inset:0}
.ask{border-radius:18px;padding:28px;gap:18px}.ask .q{font-size:30px;line-height:36px}
.opt{min-height:64px;padding:8px 20px;font-size:19px;line-height:24px}
.trust{flex-direction:row;justify-content:space-between;padding-top:26px;padding-bottom:26px;border-top:1px solid #DCCFE6;border-bottom:1px solid #DCCFE6}
.sec{padding-top:104px;padding-bottom:104px;gap:48px}
.two{flex-direction:row;gap:80px;align-items:center}.two>*{flex:1 1 0;min-width:0}.two.top{align-items:flex-start}
.three{flex-direction:row;gap:48px}.three>*{flex:1}
.grid2{display:grid;grid-template-columns:repeat(3,1fr);column-gap:48px}
.story .shot{order:0}
.step{flex-direction:column;gap:14px}.num{font-size:72px;line-height:72px;width:auto}
.pull{font-size:clamp(46px,4.5vw,64px);line-height:1.06;letter-spacing:-.037em}
.tbl td,.tbl th{padding:22px 28px;font-size:18px;line-height:26px}.tbl th{font-size:20px}
.plan{padding:24px}.plan.on{padding:23px}.plan .n{font-size:21px;line-height:28px}.amt{font-size:32px;line-height:38px}
.intake{padding-top:88px;padding-bottom:88px}.stack{gap:40px;text-align:center}
.foot{padding-top:56px;padding-bottom:56px}
.qa summary{font-size:20px;line-height:28px;padding:22px 0}.qa p{padding-bottom:22px;margin-top:-12px}
.last{padding-top:104px;padding-bottom:104px}
.sticky{display:none}
}
@media(max-width:959px){.last{padding:0}.qs{margin-top:24px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.sticky{transition:none}}
"""

JS = r"""
(function(){
  var V=document.body.dataset.variant, FORM='https://business.tellescope.com';
  function dl(ev,extra){window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:ev,variant:V},extra||{}));}
  dl('lp_view');
  var start=document.getElementById('start'), frame=document.getElementById('intake'), bar=document.getElementById('stickyBar');
  var started=false, sent={};
  function once(ev){if(!sent[ev]){sent[ev]=1;dl(ev);}}
  function begin(){if(!started){started=true;dl('intake_start');}}

  // Every start control goes to the form. Which symptom tile was tapped is deliberately not recorded.
  document.addEventListener('click',function(ev){
    var a=ev.target.closest&&ev.target.closest('a[data-cta]'); if(!a)return;
    ev.preventDefault(); dl('cta_click',{placement:a.dataset.cta});
    var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
    start.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});
    start.focus({preventScroll:true}); begin();
  });

  // Phone bar: shown between the hero and the form, and again after the form.
  if('IntersectionObserver' in window){
    var heroIn=true,formIn=false,lastIn=false;
    var paint=function(){bar.classList.toggle('show',!heroIn&&!formIn&&!lastIn);};
    new IntersectionObserver(function(es){heroIn=es[es.length-1].isIntersecting;paint();}).observe(document.getElementById('hero'));
    new IntersectionObserver(function(es){lastIn=es[es.length-1].isIntersecting;paint();}).observe(document.getElementById('last'));
    new IntersectionObserver(function(es){formIn=es[es.length-1].isIntersecting;paint();}).observe(start);
    new IntersectionObserver(function(es,o){if(es[es.length-1].isIntersecting){begin();o.disconnect();}},{rootMargin:'0px 0px -45% 0px'}).observe(frame);
  }

  // Keep the ad's own campaign tags when someone moves to the other page. Nothing they answered is passed.
  var link=document.getElementById('other'), q=new URLSearchParams(location.search), keep=new URLSearchParams();
  q.forEach(function(v,k){if(/^(utm_[a-z]+|gclid|gbraid|wbraid)$/.test(k))keep.set(k,v);});
  if(String(keep))link.href+='?'+keep;

  // Tellescope posts its height as the form grows, plus submit / payment messages.
  window.addEventListener('message',function(ev){
    if(ev.origin!==FORM||ev.source!==frame.contentWindow)return;
    var d=ev.data;
    if(typeof d==='string'){
      if(d.toLowerCase().indexOf('submit')>-1)once('intake_lead');
      try{d=JSON.parse(d);}catch(_e){return;}
    }
    if(!d||typeof d!=='object')return;
    if(d.type==='height'&&+d.height>0)frame.style.height=Math.min(Math.max(+d.height+32,420),6000)+'px';
    if(d.type==='submit'||d.submitted)once('intake_lead');
    if(d.type==='continue_to_payment')once('continue_to_payment');
  });
})();
"""


def ic(kind, c='#853FAC'):
    p = {'y': 'M4 10.5l4 4 8-9', 'x': 'M5 5l10 10M15 5L5 15'}.get(kind)
    body = f'<path d="{p}"/>' if p else '<path d="M3 10h14"/><path class="v" d="M10 3v14"/>'
    return (f'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="{c}" stroke-width="2.2" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{body}</svg>')


def shot(name, sizes, style='', cls='pic', pos='50% 50%', cap='', eager=False):
    cap = f'<span class="cap">{e(cap)}</span>' if cap else ''
    load = 'fetchpriority="high"' if eager else 'loading="lazy"'
    return (f'<div class="shot {cls}" style="{style}"><img src="/lp/assets/{name}-1200.webp" '
            f'srcset="/lp/assets/{name}-640.webp 640w, /lp/assets/{name}-1200.webp 1200w" sizes="{sizes}" '
            f'alt="" {load} style="object-position:{pos}">{cap}</div>')


def ticks(items, kind='y', c='#853FAC'):
    return ''.join(f'<li class="tick">{ic(kind, c)}<span>{e(t)}</span></li>' for t in items)


def ask(p, title, place, tag):
    tiles = ''.join(f'<a class="opt" href="#start" data-cta="{place}">{e(o)}</a>' for o in p['opts'])
    return (f'<div class="ask"><{tag} class="q">{e(title)}</{tag}><div class="opts" data-heat-quiet>{tiles}</div>'
            f'<p class="fine">{e(p["askfine"])}</p></div>')


def page(p):
    prod = next(x for x in F.PRODUCTS if x['slug'] == p['product'])
    # A price or form change in funnels.py must be carried over here on purpose, not silently missed.
    ours = {n[2] for n in p['plans']}
    if p['code'] == 'a2':
        # Stripe charges per 84 days, from the owner's Stripe screenshots 2026-12-28. The only six items sold:
        # desvenlafaxine, paroxetine $178; estradiol pill + progesterone $199; estradiol patch, cream, gel $269.
        # Progesterone added to a patch, cream or gel costs nothing extra (owner 2026-12-28).
        assert ours == {'$178', '$199', '$269'} and '$178' in p['price'], 'a2: prices differ from Stripe'
    assert {n[2] for n in prod['plans']} <= ours, f"{p['code']}: prices differ from funnels.py"
    assert prod['price_from'].split('/')[0].strip() in p['price'], p['code']
    src = (f"https://business.tellescope.com/e/public/form?f={prod['formid']}&businessId=67fe9d4248c4ab911e8bdcd6"
           "&nextFormId=&publicIdentifier=&customTypeId=&orgIds=&skipMatch=false&autoStart=false&sessionId=&")
    half = '(min-width:960px) 45vw, 100vw'
    illus = 'Illustration only. Not the actual product.'
    person = 'Illustration only. Not a patient or a result.'

    pics = shot(p['hero'], half, cls='a', pos=p['heropos'], cap=person, eager=True)
    if p['hero2']:
        pics += shot(p['hero2'], '(min-width:960px) 40vw, 34vw', cls='b', pos='50% 22%', cap=illus)
    items = ''.join(f'<div class="li"><h3>{e(t)}</h3><p class="mut">{e(s)}</p></div>' for t, s in p['prod'])
    if p['prodpic']:
        product = (f'<div class="two">{shot(p["prodpic"], half, "height:clamp(270px,43vw,620px)", cap=illus)}'
                   f'<div class="col" style="gap:24px"><h2>{e(p["prodh"])}</h2><div class="list">{items}</div></div></div>')
    else:
        product = f'<h2>{e(p["prodh"])}</h2><div class="list grid2">{items}</div><p class="mut">{e(p["prodnote"])}</p>'
    story = ''.join(f'<p class="big">{e(x)}</p>' for x in p['story'])
    steps = ''.join(f'<li class="step"><div class="num" aria-hidden="true">{i}</div><div class="col" style="gap:4px"><h3>{e(a)}</h3>'
                    f'<p class="mut">{e(b)}</p></div></li>' for i, (a, b) in enumerate(p['steps'], 1))
    (ha, hb), rows = p['cmp'][0], p['cmp'][1:]
    table = (f'<table class="tbl"><thead><tr><th scope="col">{e(ha)}</th><th scope="col" class="us">{e(hb)}</th></tr></thead><tbody>'
             + ''.join(f'<tr><td>{e(a)}</td><td class="us">{e(b)}</td></tr>' for a, b in rows) + '</tbody></table>')
    plans = ''.join(f'<div class="plan{" on" if on else ""}"><div class="t">' + (f'<div class="sug">{e(sug)}</div>' if sug else '')
                    + f'<div class="n">{e(n)}</div><div class="s">{e(s)}</div></div><div class="amt">{e(a)}</div></div>'
                    for n, s, a, on, sug in p['plans'])
    faq = ''.join(f'<details class="qa"{" open" if i == 0 else ""}><summary><span>{e(q)}</span>{ic("+")}</summary>'
                  f'<p class="mut">{e(a)}</p></details>' for i, (q, a) in enumerate(p['faq']))
    end = f'<p class="mut">{e(p["nofitend"])}</p>' if p.get('nofitend') else ''
    la, lb = p['link']

    gtm = re.search(r"<script>\(function\(w,d,s,l,i\).*?</script>", F.head(prod, 'f1', p['code']), re.S).group(0)
    return f'''<!DOCTYPE html>
<!-- Generated by scripts/lp/profiles.py. Edit that file, not this one. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>See if you qualify | DirectCare AI</title>
<meta name="description" content="Free online evaluation, reviewed by a US-licensed clinician.">
<meta name="robots" content="noindex,nofollow">
<link rel="preconnect" href="https://business.tellescope.com">
<link rel="preload" href="/lp/assets/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" type="image/png" href="/icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png">
{gtm}
<script src="/js/dc-heat.js?v=20261228" defer></script>
<style>{CSS}</style>
</head>
<body data-variant="{p['code']}">
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-N7ZG3PT8" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<header class="head"><img src="/logo-color.png" alt="DirectCare AI"><a class="btn" href="#start" data-cta="nav">Start</a></header>
<main>
<section class="hero" id="hero"><div class="hero-l"><div class="hero-txt"><h1>{e(p['h1'])}</h1><p class="big mut sub">{e(p['sub'])}</p><p class="price">{e(p['price'])}</p></div>
{ask(p, p['q'], 'hero', 'h2')}</div><div class="pics">{pics}</div></section>
<ul class="trust">{ticks(p['trust'])}</ul>
<section class="sec">{product}</section>
<section class="sec tint"><div class="two story"><div class="col" style="gap:24px"><p class="pull">{e(p['pull'])}</p><h2 style="font-size:22px;line-height:30px;letter-spacing:-.2px;font-weight:600">{e(p['storyh'])}</h2>{story}</div>
{shot(p['storypic'], half, 'height:clamp(300px,42vw,600px)', pos=p['storypos'], cap=person)}</div></section>
<section class="sec"><h2>How it works</h2><ol class="three" style="list-style:none">{steps}</ol>
{shot('delivery', '(min-width:1240px) 1200px, 100vw', 'height:clamp(260px,32vw,460px)', pos='50% 82%')}</section>
<section class="sec tint"><div class="two top"><div class="col" style="gap:18px"><h2>{e(p['objh'])}</h2><p class="big">{e(p['objp'])}</p><p class="mut">{e(p['cant'])}</p></div>{table}</div></section>
<section class="sec"><div class="two top"><div class="col" style="gap:18px"><h2>{e(p['priceh'])}</h2><p class="big">{e(p['pricep'])}</p><ul class="col" style="gap:10px">{ticks(p['incl'])}</ul></div>
<div class="col" style="gap:12px">{plans}<a class="btn" style="margin-top:8px" href="#start" data-cta="price">See if I qualify</a><p class="mut small">{e(p['pricefine'])}</p></div></div></section>
<section class="sec intake" id="start" tabindex="-1" style="outline:0" aria-label="Start your evaluation"><div class="stack"><div class="col" style="gap:16px"><h2>Start your evaluation</h2><p class="big">{e(p['intakep'])}</p></div>
<div class="col" style="gap:20px"><iframe id="intake" src="{e(src)}" title="Evaluation form" loading="eager" allow="clipboard-write; clipboard-read" referrerpolicy="no-referrer-when-downgrade"></iframe>
<p>{e(la)} <a id="other" href="/lp/{p['other']}" style="font-weight:600">{e(lb)}</a>.</p></div></div></section>
<section class="sec tint"><div class="two top"><div class="col" style="gap:20px"><h2>{e(p['nofith'])}</h2><ul class="col" style="gap:14px">{ticks(p['nofit'], 'x', '#1A0D24')}</ul>{end}</div>
<div class="col qs" style="gap:24px"><h2>Questions</h2><div class="faq" data-heat-quiet>{faq}</div></div></div></section>
<section class="sec last" id="last">{ask(p, p['lastq'], 'last', 'h2')}</section>
</main>
<footer class="foot"><img src="/logo-color.png" alt="DirectCare AI"><p>{e(p['foot'][0])}</p>
<p>Side effects: if you have a side effect, {'contact your clinician right away. Don’t stop a non-hormonal medicine suddenly without asking them first' if p['code'] == 'a2' else 'stop and contact your clinician'}. You can report it to us at <a href="mailto:support@directcare.ai">support@directcare.ai</a>, or to the FDA at <a href="https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program" target="_blank" rel="noopener noreferrer">MedWatch</a> or 1-800-FDA-1088. Tell your clinician if you are pregnant, planning to become pregnant, or breastfeeding.</p>
<p><a href="/privacy-policy">Privacy</a> &middot; <a href="/terms-and-conditions">Terms</a> &middot; {e(ADDRESS)}</p></footer>
<div class="sticky" id="stickyBar"><div><b>{e(p['st'])}</b><span class="mut small">Free to check</span></div><a class="btn" href="#start" data-cta="sticky">See if I qualify</a></div>
<script>{JS}</script>
</body>
</html>
'''


def main():
    stale = []
    for p in (HAIR,):
        out = F.OUT / p['code'] / 'index.html'
        text = page(p)
        if '--check' in sys.argv:
            if not out.exists() or out.read_text(encoding='utf-8') != text:
                stale.append(str(out))
            continue
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(text, encoding='utf-8')
        print('wrote', out.relative_to(F.ROOT), len(text))
    if stale:
        sys.exit('STALE: ' + ', '.join(stale))


if __name__ == '__main__':
    main()
