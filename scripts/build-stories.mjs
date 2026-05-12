/**
 * Year-by-year reporting (STORIES) for Beyond the Waterline.
 *
 * Authored prose for the four-lane "report" UI:
 *   - titleIxPolicyEvent / titleIxNote  →  Policy lane
 *   - mediaResearchEvent / mediaNote    →  Media lane
 *   - broadcastNote                     →  League lane
 *   - salaryNote (or nilPolicyEvent/nilNote when present) → Culture & economy lane
 *
 * Imported and applied by scripts/build-data.mjs after CSV merging — so the
 * rich notes survive every `npm run build:data` rebuild. The CSV sheets still
 * hold the raw numeric data (viewership, attendance, salary, participation,
 * NIL market size, etc.); this module is the source of truth for narrative.
 *
 * Also runnable directly (`node scripts/build-stories.mjs`) as a one-shot
 * patch on an existing data/timeline.json — useful when CSVs are not being
 * rebuilt and only the narrative needs refreshing.
 *
 * Sources consulted:
 *   - NFHS High School Athletics Participation Survey
 *   - NCAA Sports Sponsorship & Participation Rates
 *   - Cooky, Messner & Musto, "One and Done: The Long Eclipse of
 *     Women's Televised Sports" (USC, 2014; updated 2019)
 *   - WNBA / NCAA / AIAW championship records
 *   - Sports Media Watch, ESPN broadcast reporting (1997–2024)
 *   - Case law: Grove City v. Bell (1984), Franklin v. Gwinnett (1992),
 *     Cohen v. Brown (1996), NCAA v. Alston (2021)
 *   - On3 NIL Valuation rankings (2021–2024)
 *   - AP / NYT / ESPN reporting on WNBA media deals 2020–2024
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "data", "timeline.json");

export const STORIES = {
  1972: {
    titleIxPolicyEvent: "Title IX signed (June 23)",
    titleIxNote:
      "President Nixon signs the Education Amendments Act. Title IX, §1681: no person shall, on the basis of sex, be excluded from any education program receiving federal funds. Schools must offer equal athletic opportunity or risk losing funding. 132,000 girls play high-school basketball — fewer than the total boys playing in a single state like Texas.",
    mediaResearchEvent: null,
    mediaNote:
      "Zero national TV coverage of women's basketball. ABC, CBS and NBC carry no women's college games. ESPN does not yet exist. Newspaper coverage is local at best — most state HS girls' tournaments aren't even printed in box scores. Women's share of US sports media coverage is effectively 0%.",
    broadcastNote:
      "No US women's professional league exists. The Association for Intercollegiate Athletics for Women (AIAW), founded the prior year, governs women's college sports. AIAW championships aren't televised. The NCAA still refuses to govern women's sports — calling it inappropriate for a 'men's athletic association.'",
    salaryNote:
      "Amateur era. Athletic scholarships for women: effectively zero. Lusia Harris is enrolling at Delta State on one of the first Title IX–era scholarships, but no professional pathway exists in the United States after college. Best US women either coach, teach PE, or quit the sport altogether.",
  },
  1973: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "First full Title IX year. Schools scramble to start girls' programs to avoid federal-funding risk. Girls' HS basketball jumps from 132K to 152K — a 15% one-year leap. Basketball is the easiest sport to add: one ball, one indoor court, low equipment cost. Most enforcement is school-by-school, often after a parent complaint.",
    mediaResearchEvent: null,
    mediaNote:
      "Local newspapers begin running state girls' tournament results for the first time in many states. Still no network TV coverage. ABC's Wide World of Sports occasionally airs a women's basketball clip as cultural curiosity. No major paper employs a women's sports columnist.",
    broadcastNote:
      "Immaculata College (PA), coached by Cathy Rush, wins the AIAW national championship 59–52 over Queens College at Queens. Played in front of ~3,000 fans. No TV. Immaculata's 'Mighty Macs' begin a three-peat that becomes folk legend — the team played in habits until uniforms arrived.",
    salaryNote:
      "Title IX has no immediate effect on scholarships. The first women's athletic scholarships are starting to appear at Tennessee (Pat Summitt's first year as head coach, age 22), Delta State, and Wayland Baptist — funded by individual boosters, not athletic budgets. Average coaching salary for women's basketball: under $5K a year.",
  },
  1974: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "Title IX growth continues — 172K girls play HS basketball, up 30% from the 1972 baseline. AIAW now governs women's college sports nationally; the NCAA still refuses to add women's championships. Compliance remains inconsistent: many districts add programs in name only, with no facilities, no travel, and shared coaches.",
    mediaResearchEvent: null,
    mediaNote:
      "First nationally televised women's college basketball game: Immaculata vs Maryland at the Palestra in Philadelphia. NBC News covers it as a social-progress story rather than a sporting event. The framing — 'look, women are playing!' — sets the template that the Cooky study will later document as structural exclusion.",
    broadcastNote:
      "Immaculata three-peats the AIAW championship under Cathy Rush. The 'Mighty Macs' go undefeated through their 1973–74 season. Across the country, Delta State's Lusia Harris — likely the best women's basketball player of the decade — leads her team toward the era's next dynasty.",
    salaryNote:
      "Lusia Harris, the dominant women's college player of the era, earns no professional pay. In 1977 the NBA's New Orleans Jazz will draft her in the 7th round — the only woman ever officially drafted by an NBA team — but no contract is offered and no league exists. After college, the best US women coach high school or leave the sport.",
  },
  1975: {
    titleIxPolicyEvent: "HEW Title IX regulations issued",
    titleIxNote:
      "The US Department of Health, Education and Welfare publishes the implementing regulations for Title IX. Schools are given a three-year compliance window — deadline July 1978. Basketball programs accelerate. President Ford signs after extensive public hearings; men's coaching lobbies (NCAA, NACDA) push for a 'revenue sports' exemption that ultimately fails.",
    mediaResearchEvent: null,
    mediaNote:
      "Sports Illustrated runs its first feature treating women's basketball as a sport rather than a curiosity ('A Time for Women', May 1975). CBS airs the AIAW Final on a weekend afternoon — a 1.5 Nielsen rating, marginal by network standards but a precedent. National sports-talk radio still ignores women's college basketball entirely.",
    broadcastNote:
      "Delta State wins the AIAW national title behind Lusia Harris — three-time AIAW Player of the Year and (in 2022) the subject of a Best Documentary Short Oscar. Title IX backlash also peaks: the NCAA convention votes to lobby Congress for partial exemption from Title IX. The fight fails; the women's pipeline keeps growing.",
    salaryNote:
      "Tennessee head coach Pat Summitt is paid roughly $250 a month and washes the team uniforms herself. AIAW restricts athletic-scholarship value and recruiting spending — the women's college model is officially amateur in a way the men's never was. Coaches universally hold a second job (PE teacher, athletic trainer, dorm parent).",
  },
  1976: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "193K girls play HS basketball. Schools build infrastructure as the 1978 HEW compliance deadline approaches — federal-funding leverage drives the expansion, not local enthusiasm. The first wave of fully Title IX–shaped HS players (those who grew up with school basketball available) hits ninth grade.",
    mediaResearchEvent: "Olympic basketball — first women's event",
    mediaNote:
      "Montreal Olympics broadcast women's basketball for the first time in Olympic history. ABC airs the USA's silver-medal run. The roster includes Pat Head (later Pat Summitt) and Lusia Harris, who scores the first basket in Olympic women's basketball history. For most US viewers, this is the first exposure to the sport at the elite level.",
    broadcastNote:
      "OLYMPIC DEBUT. Six teams compete. USSR wins gold behind 6'11\" center Uljana Semjonova (entered the Games on a five-year international win streak). USA wins silver — Harris leads the scoring; Pat Head is on the floor. Bulgaria takes bronze. The US team had to play through a qualifying tournament just to make Montreal.",
    salaryNote:
      "Olympic gold and silver medalists return to no US professional league. Some players go to Europe (Italian and Israeli clubs are starting to pay), most leave the game entirely. Lusia Harris's only post-Olympic basketball income is a brief Harlem Globetrotters appearance years later — and that as a novelty, not a contract.",
  },
  1977: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "238K girls now play HS basketball — a 1.8x increase over the 1972 baseline. Federal scrutiny intensifies as the HEW compliance deadline approaches; schools quietly add girls' programs to avoid Title IX audits. NCAA continues lobbying Congress for partial exemption; bill dies in committee.",
    mediaResearchEvent: null,
    mediaNote:
      "ABC airs the AIAW Final (Delta State vs LSU). Carol Blazejowski (Montclair State) scores 52 against Queens at Madison Square Garden — the New York Times runs a long feature. 'The Blaze' becomes the first nationally recognized women's basketball star. National sports columnists still treat her as a one-off.",
    broadcastNote:
      "Carol Blazejowski sets the women's all-time scoring record at Montclair State. The NBA's New Orleans Jazz select Lusia Harris in the 7th round of the draft — the only woman ever officially drafted by an NBA team. Harris declines (she is pregnant) and the gesture remains symbolic. No US women's pro league exists.",
    salaryNote:
      "The NBA draft of Lusia Harris is a stunt — no contract was on the table. Two years later Ann Meyers (UCLA) will sign a $50K trial deal with the Indiana Pacers, also without making the team. Outside one-off media events, no economic pathway exists for women in pro basketball. Italy and Israel begin recruiting top US college seniors.",
  },
  1978: {
    titleIxPolicyEvent: "HEW compliance deadline",
    titleIxNote:
      "The HEW Title IX compliance deadline passes (July 1978). Schools are now technically required to provide equal athletic opportunity. Enforcement is weak — almost no school loses federal funding — but programs proliferate. 258K girls now play HS basketball, almost double the 1972 figure. Title IX's pipeline effect is undeniable.",
    mediaResearchEvent: null,
    mediaNote:
      "NBC broadcasts the AIAW Final (Old Dominion vs UCLA). Nancy Lieberman emerges as a national name. Sports Illustrated puts a women's basketball player on its cover for the first time (Carol Blazejowski, March 1978). Most coverage still frames the women's game as either inspiring or inferior — rarely as a competitive sport on its own terms.",
    broadcastNote:
      "Old Dominion wins the AIAW championship behind freshman Nancy Lieberman — defeating UCLA 90–74. Lieberman, 19, becomes the youngest player to lead a college team to a national title. The AIAW tournament expands to 24 teams. ESPN does not yet exist; ODU's run is followed mostly through newspaper recaps.",
    salaryNote:
      "Wayland Baptist (TX), a small religious school, wins multiple AIAW titles in the 1970s on full scholarships funded by a local oilman. Most other schools offer partial aid or none. The 'amateur' model is unraveling — major-program coaches privately admit recruiting illegally. The Women's Professional Basketball League (WBL) is being organized for a 1978–79 launch.",
  },
  1979: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "262K girls play HS basketball — Title IX participation now nearly double the 1972 baseline. The NCAA, alarmed by the AIAW's growth and Title IX's success, begins planning to absorb women's championships. ESPN launches in September 1979 but ignores women's sports for most of its first decade.",
    mediaResearchEvent: null,
    mediaNote:
      "Old Dominion–Louisiana Tech rivalry attracts regional TV interest. Major networks still consider women's basketball a niche product. ESPN, launched September 7, 1979, will eventually be the catalyst — but in year one it carries no women's college basketball. Carol Blazejowski wins a second consecutive Wade Trophy.",
    broadcastNote:
      "Nancy Lieberman wins her second Wade Trophy at Old Dominion; ODU repeats as AIAW champion. The Women's Professional Basketball League (WBL) launches December 1978 with eight teams — the first US women's pro league. Houston Angels win the inaugural WBL title. The league will collapse within three seasons.",
    salaryNote:
      "WBL salaries range from $5K to $15K per season for most players; Nancy Lieberman is drafted into the league at $50K. No TV deal, few sponsors, opaque finances. Iron Dukes (Texas) fold mid-season. WBL becomes the third US women's pro league to die in this era. Top US women begin signing with Italian and Spanish clubs for $30K–$60K.",
  },
  1980: {
    titleIxPolicyEvent: "NCAA begins tracking women's programs",
    titleIxNote:
      "NCAA begins formally tracking women's basketball programs as it plans to absorb women's championships — 780 schools sponsor women's basketball at NCAA membership levels. The Carter administration's boycott of the Moscow Olympics cuts off what would have been the second major national showcase for US women's basketball.",
    mediaResearchEvent: null,
    mediaNote:
      "Olympic boycott. NBC had bought rights and was preparing a women's basketball promotional package — instead the network airs the 'Liberty Bell Classic' alternate games, which draw negligible viewership. Women's basketball loses its planned media moment. AIAW championship still gets local affiliate coverage but no national prime-time slot.",
    broadcastNote:
      "WBL begins its second season. Houston Angels become the WBL's first champion. Nancy Lieberman is traded to the Dallas Diamonds. Half the league's teams are losing money. AIAW still governs college play — Old Dominion completes a third straight national title behind Lieberman's senior year. NCAA poised to take over in 1981.",
    salaryNote:
      "WBL pay structure: Nancy Lieberman earns $50K, most players under $10K. Iron Dukes fold mid-season; players left unpaid. The pattern of pro women's basketball arriving ahead of its broadcast and sponsorship infrastructure repeats. Italy and Spain remain the only reliable paid options for elite Americans.",
  },
  1981: {
    titleIxPolicyEvent: "NCAA takes over women's sports",
    titleIxNote:
      "NCAA Convention votes to govern women's athletics — directly displacing the AIAW. Most schools shift their women's programs from AIAW to NCAA almost overnight. Larger budgets and TV exposure follow, but men's sports retain all revenue and most institutional power. The structural revenue imbalance is baked in from day one.",
    mediaResearchEvent: null,
    mediaNote:
      "ESPN broadcasts its first NCAA women's basketball games in late 1981. CBS picks up the AIAW Final one last time — the final AIAW championship game ever televised. WBL collapses mid-season; television writes off pro women's basketball as commercially unproven.",
    broadcastNote:
      "WBL FOLDS mid-season — the third US women's pro league to fail. AIAW holds its final championship: Louisiana Tech defeats Tennessee 79–59 in Eugene, OR. NCAA poaches AIAW's marquee programs by offering bigger budgets, more scholarships, and travel money. AIAW will dissolve by 1983 after losing an antitrust suit against the NCAA.",
    salaryNote:
      "WBL bankruptcy leaves players unpaid; some sue. Players who had quit other jobs lose their incomes outright. The cycle resets to zero. Top US women's basketball players now go to Italy and Spain to earn a living — beginning the overseas-economy pattern that will last more than four decades.",
  },
  1982: {
    titleIxPolicyEvent: "First NCAA Women's Tournament",
    titleIxNote:
      "First NCAA Women's Basketball Tournament held — 32 teams. 283K girls now play HS basketball. AIAW runs a parallel tournament its last year but can't keep the schools. By 1983 the AIAW will dissolve. Title IX is increasingly interpreted to require not just access but funding parity in scheduling, travel, and equipment.",
    mediaResearchEvent: null,
    mediaNote:
      "First NCAA Women's Final on CBS — Louisiana Tech 76, Cheyney State 62, in Norfolk. ESPN airs other tournament rounds in late-night slots. No prime-time national coverage. Lynette Woodard (Kansas) becomes a household name in basketball circles after a four-year career as the all-time NCAA scoring leader (men's or women's at that point).",
    broadcastNote:
      "FIRST NCAA WOMEN'S CHAMPIONSHIP. Louisiana Tech defeats Cheyney State 76–62. Janice Lawrence named Most Outstanding Player. Cheyney head coach C. Vivian Stringer — the only person to later lead three different programs to the Final Four (Cheyney, Iowa, Rutgers) — establishes herself as a national figure.",
    salaryNote:
      "Lynette Woodard finishes Kansas with the all-time NCAA scoring record. No US pro league exists, so she'll join the Harlem Globetrotters in 1985 as their first female player. The pro pathway for the best player in the country: a barnstorming exhibition team. Italian clubs continue paying mid-career US women $30K–$80K per season.",
  },
  1983: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "AIAW officially dissolves after losing its antitrust suit against the NCAA. NCAA now governs women's basketball entirely. 290K HS girls playing. The transition years are politically uneasy — many women coaches lose their jobs as men's athletic directors take control of women's programs. Coaching gender ratio: women coached ~90% of women's college teams in 1972, ~58% by 1983.",
    mediaResearchEvent: null,
    mediaNote:
      "USC wins the NCAA title and Cheryl Miller — a freshman — becomes the first nationally famous women's college player of the modern era. ABC airs the Final. National sports media covers Miller as a star, but coverage outside of tournament time remains nil. Miller's brother Reggie (Indiana Pacers, future Hall of Famer) will later say she was the better basketball player.",
    broadcastNote:
      "USC wins the NCAA championship — 69–67 over Louisiana Tech. Cheryl Miller named Most Outstanding Player as a freshman. Coach Linda Sharp. The USC vs Louisiana Tech rivalry becomes the era's defining matchup. Old Dominion makes the Final Four but loses in the semifinal.",
    salaryNote:
      "Cheryl Miller's college years coincide with no US professional pathway — Italy and Israel begin recruiting US college stars aggressively. Average overseas contract: $30K–$60K for a starter, $80K+ for a name. For top US women players, Europe becomes the only paying job in basketball after college.",
  },
  1984: {
    titleIxPolicyEvent: "Grove City v. Bell (SCOTUS)",
    titleIxNote:
      "GROVE CITY v. BELL. Supreme Court rules Title IX applies only to specific programs receiving federal funds — not entire institutions. Schools immediately cut women's programs, citing reduced exposure. Participation growth slows; some schools eliminate women's basketball outright. Civil-rights groups begin organizing for legislative override.",
    mediaResearchEvent: null,
    mediaNote:
      "Los Angeles Olympics. USA women win gold for the first time. ABC broadcasts. Cheryl Miller becomes a national TV star. Pattern that Cooky's later study will document: Olympic broadcasts produce a short-term coverage spike that returns to baseline within months. The pipeline grows; the broadcast infrastructure doesn't.",
    broadcastNote:
      "USC wins consecutive NCAA titles. The 1983–84 USC roster — Cheryl Miller, Cynthia Cooper, Pam McGee — features three players who will define women's basketball for the next two decades. Pat Summitt is an assistant on the 1984 Olympic team that wins gold in Los Angeles, 85–55 over South Korea.",
    salaryNote:
      "Cheryl Miller is the most famous women's basketball player in America and has zero domestic pro options. Italy and Spain recruit her aggressively (she will play in Italy after USC). Some peers go to Israel and Japan. Olympic gold medalists return to no league. The Title IX pipeline now has nowhere to spill into.",
  },
  1985: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "Post–Grove City fallout. Some colleges quietly drop women's basketball — small Catholic schools and rural state colleges hit hardest. Civil-rights groups (NWLC, NOW) campaign for legislative fix. The Civil Rights Restoration Act is drafted to override Grove City. President Reagan signals he will veto.",
    mediaResearchEvent: null,
    mediaNote:
      "Old Dominion wins the NCAA title; ESPN airs the Final live. ABC's weekend women's coverage drops to about two games per season. Cooky-style longitudinal tracking has not yet begun, but academic observers note that women's sports coverage is structurally constrained — not audience-constrained.",
    broadcastNote:
      "Old Dominion defeats Georgia 70–65 for the NCAA title — coach Marianne Stanley. Tracy Claxton named Most Outstanding Player. ODU's last national championship to date. Tennessee, USC, Old Dominion, and Louisiana Tech form the early NCAA dynasty cluster.",
    salaryNote:
      "Italian Lega Basket pays Cheryl Miller and other USC stars $80K+ per season — five times what they could make in any US basketball job. The 'go overseas to play' pattern is now standard for elite US women. WBL's failure is still fresh enough that a new US pro league seems unlikely.",
  },
  1986: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "300K HS girls play basketball — first time over 300K. Programs are recovering modestly from Grove City. Civil Rights Restoration Act winding through Congress. Reagan publicly opposes; Senate Republicans split on the override. Activists organize to flip the necessary votes.",
    mediaResearchEvent: null,
    mediaNote:
      "Texas Longhorns go 34–0 — the first undefeated season in NCAA women's basketball history. CBS airs the Final (Texas over USC, 97–81). Coach Jody Conradt becomes a major national figure. Pat Summitt's Tennessee program rises in parallel. Sports media coverage outside the tournament still negligible.",
    broadcastNote:
      "TEXAS GOES 34–0. The Longhorns become the first undefeated NCAA Division I women's basketball team. Clarissa Davis named Most Outstanding Player. Coach Jody Conradt cements her legacy. Texas defeats USC 97–81 in the Final — Cheryl Miller's last college game.",
    salaryNote:
      "Cheryl Miller leaves USC; no US pro league exists. She briefly joins the revived WABA (Women's American Basketball Association) in 1986 — which folds inside a year — then plays in Europe. Pro women's basketball in the United States remains nothing. Players continue exiling to Europe to earn a living.",
  },
  1987: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "Civil Rights Restoration Act passes both houses of Congress but Reagan vetoes. Override votes are scheduled for spring 1988. Title IX still operates under Grove City constraints. Tennessee, North Carolina, and California pass state-level Title IX strengthening laws in parallel. 306K girls now play HS basketball.",
    mediaResearchEvent: null,
    mediaNote:
      "NCAA Final on CBS draws peak ratings for the early era. Pat Summitt's first national title makes news beyond basketball pages — Tennessee fans become a national following. Sports Illustrated covers women's basketball more regularly. Still no Cooky-style coverage tracking, but trade-press observers note Tennessee's draw.",
    broadcastNote:
      "TENNESSEE WINS FIRST NCAA TITLE under Pat Summitt — defeats Louisiana Tech 67–44 at the Frank Erwin Center in Austin, TX. Tonya Edwards named Most Outstanding Player. Beginning of the Tennessee dynasty, which will win 8 NCAA titles by 2008. Summitt becomes the modern face of women's college coaching.",
    salaryNote:
      "Pat Summitt's salary at Tennessee: roughly $60K. Bobby Knight (men's coach at Indiana): about $200K plus a Nike deal worth $500K+. Even at the elite level, gender pay gap in coaching is 4–5x. Overseas play remains the only post-college income for former US college stars.",
  },
  1988: {
    titleIxPolicyEvent: "Civil Rights Restoration Act",
    titleIxNote:
      "Congress overrides Reagan's veto. The Civil Rights Restoration Act restores Title IX to full institutional scope. Programs cut after Grove City begin to recover. Funding parity becomes federal mandate again. Title IX participation jumps back into growth mode — 315K HS girls playing.",
    mediaResearchEvent: null,
    mediaNote:
      "Seoul Olympics. USA women win second straight gold (101–90 over Yugoslavia). NBC airs the medal round. Teresa Edwards leads the team; Cynthia Cooper, Anne Donovan, Katrina McClain on roster. Brief media spike during the Games; coverage returns to baseline immediately after. The pattern is becoming undeniable.",
    broadcastNote:
      "USA Basketball wins Seoul gold 101–90 over Yugoslavia — second straight Olympic title. Louisiana Tech wins the NCAA title 56–54 over Auburn. NCAA tournament expands to 40 teams. Pat Summitt's Tennessee program continues building. Auburn coach Joe Ciampi becomes a national name.",
    salaryNote:
      "Olympic gold medalists return home to no professional league. Anne Donovan plays in Japan; Cheryl Miller in Italy; Cynthia Cooper in Spain and Italy. Overseas earnings normalize: $80K–$150K for the best Americans. The Liberty Basketball Association (LBA) — yet another US pro attempt — folds in months.",
  },
  1989: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "326K HS girls play basketball. Title IX participation now 2.5x the 1972 baseline — pipeline working. Court enforcement strengthening as the Franklin v. Gwinnett case heads to the Supreme Court. NCAA expands the women's tournament field from 40 to 48 teams.",
    mediaResearchEvent: "Cooky longitudinal study begins",
    mediaNote:
      "COOKY STUDY BEGINS. USC researchers Cheryl Cooky, Michael Messner, and Michela Musto begin tracking women's sports coverage on LA local affiliates and ESPN SportsCenter. BASELINE: women's sports = 5.0% of all sports coverage. This is the high-water mark; coverage % will not climb back to 5.0 until 2021.",
    broadcastNote:
      "Tennessee wins its second NCAA title under Pat Summitt — Bridgette Gordon Most Outstanding Player, defeats Auburn 76–60. NCAA tournament 48 teams. ESPN broadcasts more rounds; CBS keeps the Final. Auburn becomes the first SEC program to make consecutive title games.",
    salaryNote:
      "Average NBA salary, 1989: ~$750K. Average WNBA salary: N/A (no league exists). Top US women earn $100K–$150K in Europe. The economic gap between men's and women's basketball at this point: effectively infinite, since women have no domestic professional option to compare against.",
  },
  1990: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "345K HS girls now playing — pipeline expands steadily. Federal Title IX enforcement under the Bush administration is inconsistent — the Office for Civil Rights remains underfunded. NCAA debates expanding the women's tournament further; Stanford's Tara VanDerveer wins her first national title.",
    mediaResearchEvent: null,
    mediaNote:
      "Stanford wins the NCAA title — coach Tara VanDerveer. ESPN expands NCAA tournament early-round coverage. Cooky data: 4.8% — already slipping from the 1989 baseline despite tournament expansion. The men's NBA expanded its broadcast inventory faster, shrinking women's share.",
    broadcastNote:
      "STANFORD WINS FIRST NCAA TITLE. Defeats Auburn 88–81 — Jennifer Azzi Most Outstanding Player. Tara VanDerveer cements Stanford as a national power. The Stanford pipeline (Azzi, Katy Steding, later Sonja Henning) begins producing Olympic-level talent through Palo Alto.",
    salaryNote:
      "Top US women in Europe: Teresa Edwards earns ~$200K in Italy. Cynthia Cooper earns ~$180K in Spain. Pro women's basketball is a viable career — just not in the United States. Average European pro contract for an American: $80K–$150K. Olympic-level stars: $200K+.",
  },
  1991: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "358K HS girls play basketball. NCAA Tournament expands to 48 teams. Title IX enforcement remains weak; Franklin case pending at SCOTUS may strengthen private right of action. NWLC and the Women's Sports Foundation file supporting briefs.",
    mediaResearchEvent: null,
    mediaNote:
      "Tennessee defeats Virginia 70–67 for the NCAA title. Dawn Staley (Virginia) wins Naismith Award as best women's college player. Daniel Boudreau covers for Sports Illustrated. ESPN coverage of the women's tournament grows incrementally; Cooky data slips to 4.6%.",
    broadcastNote:
      "Tennessee defeats Virginia 70–67 in the NCAA Final. Daedra Charles named Most Outstanding Player. Pat Summitt's third title. Dawn Staley (Virginia) wins her second straight Naismith Award — will lead the US national team and later coach South Carolina to multiple NCAA titles.",
    salaryNote:
      "Dawn Staley wins back-to-back Naismith Awards but enters a US economy with no professional league. She will play in Italy, Spain, and France over the next several years. Average overseas earnings for elite US college women: $100K–$200K. Best Olympic-level players: $250K+.",
  },
  1992: {
    titleIxPolicyEvent: "Franklin v. Gwinnett County",
    titleIxNote:
      "FRANKLIN v. GWINNETT (SCOTUS, unanimous). Supreme Court rules schools can be sued for MONETARY DAMAGES under Title IX. Previously only injunctive relief was available. Now lawsuits carry financial exposure. Compliance incentive jumps dramatically. Women's programs expand further; spending gaps narrow at the margins.",
    mediaResearchEvent: "Olympics-year coverage spike",
    mediaNote:
      "Barcelona Olympics. USA women win bronze — loss to the Unified Team (former USSR) in the semifinals. Disappointment after two straight golds. NBC airs the medal round. Cooky data: 5.1% during the Games — a temporary peak driven by Olympic packaging, not ongoing investment.",
    broadcastNote:
      "Stanford wins its second NCAA title — defeats Western Kentucky 78–62. Molly Goodenbour named Most Outstanding Player. USA Basketball wins bronze in Barcelona (loss to Unified Team in semifinal). First non-gold for US women since the 1976 silver. Triggers a reorganization of USA Basketball's women's program.",
    salaryNote:
      "After the Olympic bronze, USA Basketball forms a national-team residency program — players live and train together for a year before the next Games. Stipend: $50K/year plus housing. First time US women have a domestic 'basketball salary' since the WBL. Italy, Spain, and France still serve as primary income for off-residency time.",
  },
  1993: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "378K HS girls play basketball. The 1992 Franklin ruling triggers a wave of Title IX lawsuits — especially around facilities, travel, and equipment parity. School athletic departments hire compliance officers for the first time. NCAA women's programs reach 882 sponsoring schools.",
    mediaResearchEvent: null,
    mediaNote:
      "Texas Tech wins the NCAA title behind Sheryl Swoopes, who scores 47 in the Final — still the all-time NCAA Final scoring record (men's or women's). CBS airs. Madison Avenue takes notice; Nike will sign Swoopes to the first signature women's basketball shoe in 1995. Cooky data: 4.9%.",
    broadcastNote:
      "TEXAS TECH WINS — Sheryl Swoopes scores 47 in the Final, an NCAA championship-game record that still stands. Coach Marsha Sharp. Texas Tech 84, Ohio State 82. Swoopes wins Naismith, Wade, and Wooden Awards. The dominant individual performance of the decade.",
    salaryNote:
      "Sheryl Swoopes can't get a US pro contract — there is none. Nike signs her to an endorsement deal that will, in 1995, produce the 'Air Swoopes' shoe — the first signature women's basketball shoe. Endorsements exist for stars; salary does not. Swoopes will sign in Italy, then become a WNBA charter player in 1997.",
  },
  1994: {
    titleIxPolicyEvent: "Equity in Athletics Disclosure Act",
    titleIxNote:
      "EQUITY IN ATHLETICS DISCLOSURE ACT (EADA). Schools required to publicly report athletic participation and spending by gender. Transparency reveals massive gaps — most Division I men's programs spend 3–5x what women's programs do. Reform pressure builds. 387K HS girls now play basketball.",
    mediaResearchEvent: null,
    mediaNote:
      "NCAA Women's Tournament expands to 64 teams — same format as men's. North Carolina wins the title 60–59 on a Charlotte Smith three-pointer with 0.7 seconds left. ESPN broadcasts more rounds. Coverage hours grow even as Cooky's percentage data slips slightly (men's broadcast inventory expanded faster).",
    broadcastNote:
      "NCAA TOURNAMENT EXPANDS TO 64 TEAMS — same format as men's. North Carolina defeats Louisiana Tech 60–59 in the Final — Charlotte Smith hits the title-winning three with 0.7 left. Sylvia Hatchell coaches UNC to first NCAA title. UNC becomes the era's third national contender alongside Stanford and Tennessee.",
    salaryNote:
      "EADA disclosures embarrass schools nationally — at most Division I institutions, women's basketball spends one-quarter to one-third of what men's basketball does. Reform pressure builds. Still: no US pro league. Best US women still go overseas. USA Basketball residency program continues at $50K plus housing.",
  },
  1995: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "396K HS girls play basketball. NCAA tournament now a full 64-team field. EADA's first full reporting year — spending-gap data goes public. Activist organizations begin tracking and publishing year-over-year reports comparing men's and women's program funding.",
    mediaResearchEvent: "UConn 35–0 — national TV inflection",
    mediaNote:
      "UConn goes 35–0. CBS and ESPN both bid for rights. The undefeated Huskies build new national TV audience — Rebecca Lobo becomes a household name with Sports Illustrated and Time covers. The first time a women's college basketball team is a season-long national story since Texas in 1986.",
    broadcastNote:
      "UCONN PERFECT SEASON. Defeats Tennessee 70–64 in the NCAA Final at Target Center in Minneapolis. Rebecca Lobo Most Outstanding Player. First UConn national title. Geno Auriemma's 10th season — beginning of a dynasty that will win 11 NCAA titles by 2016. Lobo, Jen Rizzotti, Jamelle Elliott form the core.",
    salaryNote:
      "Rebecca Lobo collects endorsement deals — Reebok, Spalding, McDonald's — but no US pro league exists. She will join the WNBA as a charter player in 1997. Lobo's marketability proves the audience exists. Two investor groups begin planning competing US pro leagues: the ABL (fall–winter, salary-first) and the WNBA (summer, NBA-backed).",
  },
  1996: {
    titleIxPolicyEvent: "Cohen v. Brown University",
    titleIxNote:
      "COHEN v. BROWN (1st Circuit). Court rules women's participation rates must reflect undergraduate enrollment — the 'proportionality' test. Brown had cut women's gymnastics and volleyball; court orders restoration. Schools must add women's sports OR cut men's. Landmark Title IX enforcement decision.",
    mediaResearchEvent: "Atlanta Olympics + two pro leagues launch",
    mediaNote:
      "Atlanta Olympics. USA women win gold — 'The Team' (Dawn Staley, Lisa Leslie, Sheryl Swoopes, Teresa Edwards, Rebecca Lobo). NBC broadcasts. Two professional leagues are announced the same year: the ABL (fall–winter) and the NBA-backed WNBA (summer). The pipeline now has two parallel destinations.",
    broadcastNote:
      "TWO PRO LEAGUES ANNOUNCED. American Basketball League (ABL) launches in October — eight teams, fall/winter schedule, $80K average salary, 10% league equity to players. WNBA announced for summer 1997 — NBA-backed. USA wins Olympic gold 111–87 over Brazil — Lisa Leslie 29 in the Final.",
    salaryNote:
      "ABL pays better — $80K average, with player equity (10% of league). WNBA will start at a $15K maximum salary. Players choose: better pay (ABL) or better marketing (WNBA, NBA-backed). The fork sets up a financial war the WNBA will win by 1998 — but at a structurally lower salary base that constrains the entire sport for two decades.",
  },
  1997: {
    titleIxPolicyEvent: "WNBA founded",
    titleIxNote:
      "412K HS girls play basketball. WNBA launches June 21 — Title IX's 25-year pipeline finally has a domestic professional destination. But the league's $15K maximum salary suggests it is positioned as developmental and NBA-subsidiary, not as a parity-of-pay achievement. The ABL is also playing — Columbus Quest win the ABL title.",
    mediaResearchEvent: "WNBA launches on NBC / ESPN / Lifetime",
    mediaNote:
      "WNBA launches on a combined NBC, ESPN, and Lifetime deal — total media value $60M/year. Limited prime-time slots. Cooky data: 2.1% — a DROP from the 5.0% 1989 baseline. The WNBA exists, but men's broadcast inventory expanded faster, shrinking women's share. Founding-year viewership: ~380K per game.",
    broadcastNote:
      "WNBA LAUNCHES JUNE 21, 1997. 8 teams. Houston Comets win the inaugural championship — Cynthia Cooper Finals MVP. Average attendance: 9,669/game. Average viewership: 380K/game. ABL also playing — Columbus Quest win the ABL title. Both leagues compete for talent, fans, and broadcast slots.",
    salaryNote:
      "WNBA maximum salary: $15,000 — less than the 1997 US median household income ($37K). ABL pays $80K average. WNBA's NBA backing gives it the better TV deal and marketing — but lower wages. WNBA owners are NBA owners; they set salaries downward to protect men's spending. Top players carry overseas off-season contracts as a financial necessity.",
  },
  1998: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "418K HS girls play basketball. EADA spending reports continue to embarrass schools — Tennessee, UConn, and Stanford spend the most on women's programs; football-heavy SEC schools cluster at the bottom of spending ratios. Office for Civil Rights opens its first wave of investigations under EADA.",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership climbs to 520K per game. Houston Comets two-peat behind Cynthia Cooper. NBC, ESPN, Lifetime broadcast triumvirate steady. Cooky data: 2.3%. ABL's lack of a national TV deal (Fox Sports Net regional only) begins to hurt; sponsors gravitate to the WNBA's bigger platforms.",
    broadcastNote:
      "Houston Comets repeat as WNBA champions — Cynthia Cooper repeats as Finals MVP. WNBA expands to 10 teams (Detroit Shock, Washington Mystics added). First WNBA CBA signed — max salary rises from $15K to $50K. ABL still playing; financial troubles surface late in the 1998–99 season.",
    salaryNote:
      "FIRST WNBA CBA. Max salary: $50K. Still below US median income. Cynthia Cooper — the best player in the world — earns $50K WNBA plus ~$200K from her Italian summer-league contract. Italian and Russian leagues are now established as the off-season pay model for elite WNBA stars.",
  },
  1999: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "426K HS girls play basketball. NCAA tournament fully established at 64 teams. Title IX enforcement framework mature, but spending-gap data shows compliance plateauing rather than progressing. Title IX litigation continues year over year — settlement is the typical resolution.",
    mediaResearchEvent: "ABL folds — WNBA becomes monopoly",
    mediaNote:
      "WNBA viewership peaks in the early era at 680K/game. ABC adds prime-time coverage. The ABL FOLDS in December 1998 — its eight teams gone with $3M in debt. WNBA absorbs ABL talent through a dispersal draft (Dawn Staley, Yolanda Griffith). Cooky data: 2.5%.",
    broadcastNote:
      "ABL FOLDS December 1998 — eight teams gone. WNBA absorbs ABL stars through dispersal/draft. Houston Comets three-peat behind Cynthia Cooper, now a three-time Finals MVP. League expands to 12 teams (Orlando, Minnesota added). Comets become the WNBA's first marquee story.",
    salaryNote:
      "ABL's collapse leaves the WNBA as the only US pro option. NBA owners use this to keep WNBA salaries low — there is no competing bid for talent. Max salary remains $50K. Top WNBA players continue overseas (Italy, Spain, Israel, Greece) — earning 2–4x their WNBA pay in five to six off-season months.",
  },
  2000: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "435K HS girls play basketball. Title IX baseline now 3.3x the 1972 figure. WNBA expanding rapidly. Department of Education's Office for Civil Rights issues new Title IX clarification regarding scheduling parity (game times, weekend slots, primetime exposure).",
    mediaResearchEvent: "Sydney Olympics + early WNBA peak",
    mediaNote:
      "WNBA viewership hits its all-time pre-2020 peak: 710K/game. League at 16 teams (Indiana, Seattle, Miami, Portland added). NBC, ESPN, Lifetime renew. Sydney Olympics: USA wins gold. NBC coverage spikes; Cooky data: 3.5% (Olympics-year bump).",
    broadcastNote:
      "WNBA AT 16 TEAMS — league maximum until 2026. Houston Comets four-peat — only dynasty in WNBA history through this era. Cynthia Cooper retires after the season. League at peak attendance (9,070/game). Sydney Olympics: USA Basketball wins gold 76–54 over Australia; Lisa Leslie tournament MVP.",
    salaryNote:
      "WNBA max salary stays $50K. NBA average salary: $3.6M. Gap: 72x — actually widens this year. League's expansion to 16 teams stretches finances; owners cite expansion costs to suppress wage growth. Overseas play deepens as economic norm — Russian league rises as a major employer.",
  },
  2001: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "440K HS girls play basketball. NCAA Tournament adds a Selection Sunday–style show for women — production-parity gap shrinks. WNBA's Phoenix franchise hires Cheryl Miller as head coach — symbolic milestone for the women's coaching tree.",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership slips to 650K. Lakers/76ers NBA Finals draws a huge audience and resets the comparison anchor — NBA expanding fast, WNBA flat. Cooky data: 2.8%. ESPN moves more WNBA inventory to ESPN2 and night slots; primetime windows shrink.",
    broadcastNote:
      "LA Sparks win the WNBA championship — Lisa Leslie Finals MVP. Phoenix Mercury hire Cheryl Miller as head coach. League at 16 teams, but Portland, Miami, Utah, and Cleveland franchises struggle financially. Diana Taurasi's high-school senior year; UConn signs the most-recruited freshman in women's basketball history.",
    salaryNote:
      "WNBA max salary: $56K. NBA average: $4.0M. Gap: 71x. Overseas income for elite Americans rising — Diana Taurasi already attracts interest from Russian and Italian clubs before her UConn freshman season. Pattern of US college star → WNBA + overseas career is now standard.",
  },
  2002: {
    titleIxPolicyEvent: "WNBA contraction begins",
    titleIxNote:
      "444K HS girls play basketball. NCAA passes 1,000 women's basketball programs. Title IX 30th anniversary year — federal government issues retrospective report. Bush administration commissions a panel to consider Title IX reform; the panel ultimately keeps the law intact.",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership drops to 580K. Salt Lake Winter Olympics show modest women's basketball impact. Cooky data: 2.6%. ESPN reorganizes WNBA broadcasts — fewer prime-time, more late-night. League's media value erodes; ratings fall in proportion to slot quality.",
    broadcastNote:
      "WNBA CONTRACTION BEGINS. League folds Miami Sol and Portland Fire after the season (Cleveland Rockers and Utah Starzz to follow in 2003). LA Sparks repeat as champions — Lisa Leslie back-to-back Finals MVP. League down to 14 teams. UConn wins NCAA title with Diana Taurasi, Sue Bird, Swin Cash, Tamika Williams.",
    salaryNote:
      "Max salary climbs to $65K — second CBA bump. Contracted teams release players to a dispersal draft. NBA owners absorb financial pain; some publicly question WNBA viability. League survives on NBA subsidies. Italy and Russia continue as primary off-season income for elite WNBA stars.",
  },
  2003: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "448K HS girls play basketball. The Bush administration's Title IX review panel concludes — recommends keeping the law as-is. Activists declare a partial win. The Office for Civil Rights, however, slows enforcement actions through the early 2000s as the administration de-prioritizes athletics-side enforcement.",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership: 550K. Cooky data: 2.5%. ESPN reduces WNBA windows further. Detroit Shock — 'bad-boy'–style WNBA team coached by Bill Laimbeer — wins championship and gains marketing traction, but the cultural spike doesn't translate to broadcast inventory.",
    broadcastNote:
      "Detroit Shock win WNBA championship — Ruth Riley Finals MVP. Coach Bill Laimbeer (ex-Pistons enforcer). League at 14 teams after Cleveland folds and Utah Starzz relocate to San Antonio. Orlando Miracle relocate to Connecticut, becoming the Sun. WNBA's first full year of franchise turnover.",
    salaryNote:
      "WNBA max: $78K. NBA average: $4.4M. Gap: 56x. Overseas income for top Americans like Taurasi, Leslie, Catchings now routinely 5–10x WNBA pay. Russian league rises as the off-season pay leader — UMMC Ekaterinburg becomes the dominant employer of top US women.",
  },
  2004: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "451K HS girls play basketball. Title IX status quo holds; OCR enforcement remains tepid under the Bush DOE. Athens Olympics renew interest in women's sports broadly; women's basketball remains a prestige but un-marketed property.",
    mediaResearchEvent: "Olympics-year coverage spike (Athens)",
    mediaNote:
      "Athens Olympics. USA women win gold. NBC airs. Cooky data: 3.2% — Olympics bump. WNBA viewership: 520K. The 30-year longitudinal study now half complete — Cooky writes a mid-point conclusion: 'coverage flat, women's participation surging — this is structural exclusion, not a market failure.'",
    broadcastNote:
      "Seattle Storm win their first WNBA championship — Lauren Jackson regular-season MVP, Betty Lennox Finals MVP. Sue Bird/Jackson era begins. USA Basketball wins Athens gold 74–63 over Australia. Diana Taurasi finishes UConn career with three NCAA titles; will be WNBA #1 overall pick.",
    salaryNote:
      "WNBA max climbs to $90K — first time at parity with US median household income. NBA average: $4.6M. Gap: 51x. Taurasi enters WNBA at $44K rookie scale plus a Russian off-season contract for ~$400K. Overseas income is now baked into rookie financial planning.",
  },
  2005: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "457K HS girls play basketball — pre-recession peak. Title IX participation now 3.4x the 1972 baseline. NCAA expansion stable at ~1,012 women's programs. Compliance reporting continues; gaps persist at lower divisions and football-heavy schools.",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership: 500K. Cooky data: 2.6%. ESPN and ABC renew but reduce slots. Sacramento Monarchs win the title. The 'no marquee TV partner' pattern hardens. WNBA's broadcast contract continues at ~$10M/year — a fraction of any men's pro-league deal in the same era.",
    broadcastNote:
      "Sacramento Monarchs win the WNBA championship — Yolanda Griffith Finals MVP. Lauren Jackson named regular-season MVP. WNBA at 13 teams. Phoenix Mercury rising; Charlotte Sting fold after this season. UConn wins NCAA title behind Diana Taurasi's underclassman teammates — pipeline through Storrs continues.",
    salaryNote:
      "WNBA max: $90K. NBA max contract jumps to $28M with the league's new TV deal. Gap at the elite tier: ~311x. Lauren Jackson — the best player in the world — earns less than an NBA player on a 10-day contract. Italian, Russian, and Turkish leagues all bidding for top US women players.",
  },
  2006: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "453K HS girls play basketball — first decline since the 1970s, the beginning of modest demographic flattening. Title IX enforcement stable but cautious; OCR backlogged. Activist groups begin planning Title IX 35th-anniversary advocacy.",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership: 480K. Cooky data: 2.5%. Detroit Shock win second title — Laimbeer coach. ESPN further reduces broadcast windows. League and players begin quiet talks toward a new CBA in 2008. Coverage media-share continues hovering at 2.5–3.0%.",
    broadcastNote:
      "Detroit Shock win second WNBA championship — Deanna Nolan Finals MVP, coach Bill Laimbeer. League at 14 teams (Charlotte Sting fold; Chicago Sky added). Lauren Jackson and Diana Taurasi at peak. Maryland wins NCAA title — Brenda Frese coach, Crystal Langhorne and Marissa Coleman key contributors.",
    salaryNote:
      "WNBA max: $95K. Top players routinely earn 5–10x more overseas. Russian UMMC Ekaterinburg pays $600K–$1.5M to its American imports. Pattern hardens: WNBA salary is a 'second job' for elite Americans — the primary income comes from Europe and Russia.",
  },
  2007: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "448K HS girls play basketball. NCAA expands women's programs to 1,018. Title IX 35th anniversary. OCR finally begins addressing long-festering complaints around facilities and travel — but enforcement remains piecemeal.",
    mediaResearchEvent: "Imus / Rutgers — talk radio targets college players",
    mediaNote:
      "WNBA viewership: 460K. Cooky data: 2.6%. Phoenix Mercury win first championship — Diana Taurasi Finals MVP. Parallel story: Don Imus and WFAN producers attack Rutgers' national-runner-up team (C. Vivian Stringer) with racist, sexist on-air language; the squad briefly owns network news cycles — visibility through harm, not highlights. Imus is fired; mainstream sports media still barely expands routine women's coverage.",
    broadcastNote:
      "PHOENIX MERCURY WIN FIRST WNBA CHAMPIONSHIP. Diana Taurasi Finals MVP. Coach Paul Westhead's run-and-gun system. Cappie Pondexter on roster. COLLEGE THREAD: Rutgers reaches the NCAA title game; the season is defined nationally by the Imus scandal and the team's Capitol Hill / White House response as much as by the loss to Tennessee.",
    salaryNote:
      "WNBA max: $95K (flat). Taurasi's off-season at UMMC Ekaterinburg: $1.5M+. Pattern: WNBA salary is roughly 6% of an elite player's annual basketball income. Overseas leagues fund WNBA stars' lifestyles — the WNBA itself is a part-time complement for the league's top tier.",
  },
  2008: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "444K HS girls play basketball. Recession begins; school athletic budgets cut. Some districts reduce JV programs. Title IX still on the books but enforcement de-prioritized as DOE faces cuts. NCAA at 1,020 women's programs.",
    mediaResearchEvent: "Olympics-year coverage spike (Beijing)",
    mediaNote:
      "Beijing Olympics. USA women win fourth straight gold (66 straight international wins). NBC airs the medal round. Cooky data: 3.1% — Olympics bump. WNBA viewership: 440K. Cathy Engelbert not yet involved. New CBA negotiations begin between WNBA owners and the players' association.",
    broadcastNote:
      "Detroit Shock win third WNBA championship in six seasons. USA Basketball wins Beijing gold 92–65 over Australia — 66-game international winning streak continues. Lisa Leslie wins her fourth Olympic gold. Sylvia Fowles and Candace Parker enter the WNBA. League at 14 teams.",
    salaryNote:
      "WNBA max: $99,500. NBA rookie minimum (no games played): $473K. The WNBA's top player earns less than an NBA bench player who never sees the floor. CBA talks tense — players push for revenue share; owners decline. Overseas pay structure remains the league's economic shadow.",
  },
  2009: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "440K HS girls play basketball. Recession effects continue. Title IX 37 years old; participation steady. NCAA at 1,022 programs. OCR begins clearing its backlog under Obama appointee Russlynn Ali — renewed Title IX athletics enforcement signaled.",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership: 430K — bottoming out. ESPN keeps the deal but reduces investment. Cooky data: 2.8%. Phoenix Mercury win second title — Taurasi regular-season MVP. League finalizes a new CBA — modest gains. Maya Moore's UConn sophomore year — pipeline marquee.",
    broadcastNote:
      "Phoenix Mercury win second championship — Diana Taurasi regular-season MVP, coach Corey Gaines. New WNBA CBA signed — max salary nudges up. League at 13 teams; Houston Comets (first dynasty) fold December 2008. Symbolic blow. UConn finishes 39–0 — Maya Moore, Tina Charles drive perfect season.",
    salaryNote:
      "New CBA: max salary edges to $99,500 — effectively flat. NBA minimum: $473K. WNBA owners (mostly NBA franchise owners) prioritize their men's products. Players quietly accept overseas as primary income. Russia, Turkey, and China now major employers of American women.",
  },
  2010: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "439K HS girls play basketball. Title IX at 38. ED OCR under Obama begins re-issuing guidance — strengthens the 3-prong proportionality test. UConn ties the women's all-time win streak under Geno Auriemma (89 straight games).",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership: 440K. Cooky data: 3.1%. Seattle Storm win WNBA championship. ESPN renews short-term deal. UConn's record streak attracts national media attention — proves women's basketball can drive ratings when promoted as a season-long story. Early Twitter era: Griner's Baylor dunks circulate as clip culture — bypassing some traditional gatekeepers.",
    broadcastNote:
      "Seattle Storm win second WNBA championship — Sue Bird, Lauren Jackson, Swin Cash. Lauren Jackson Finals MVP. UConn finishes 39–0 with an 89-game winning streak (beats the men's UCLA record set in the 1970s). Maya Moore's senior year — National Player of the Year. Brittney Griner dunks twice in an NCAA tournament game (Baylor vs Georgetown) — the power game becomes a shareable national moment.",
    salaryNote:
      "WNBA max: $99,500 (still). New CBA's modest gains stop here. NBA average: $6.0M. Lauren Jackson's WNBA pay is less than 2% of her overall basketball income (Russian off-season contract: $1.5M+). Overseas economy holds the WNBA together — and quietly anchors its wage ceiling.",
  },
  2011: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "436K HS girls play basketball. NBA lockout summer/fall 2011 disrupts the broader basketball economy. Some NBA players take exhibition gigs; women's basketball gets temporary spotlight. OCR finalizes new sexual-harassment Title IX guidance.",
    mediaResearchEvent: "NBA lockout exposes WNBA audience",
    mediaNote:
      "WNBA VIEWERSHIP +18% (520K). NBA lockout disrupts NBA season; fans discover the WNBA. ESPN promotes WNBA games more aggressively. Cooky data: 3.2%. The league squanders the moment — no infrastructure built to retain the audience. The pattern (event-driven spike, no structural follow-up) repeats.",
    broadcastNote:
      "Minnesota Lynx win first WNBA championship — Seimone Augustus Finals MVP. Maya Moore arrives as rookie. NBA lockout briefly raises the WNBA's profile. Diana Taurasi is suspended part of the season after a diuretic-test issue from her Turkish club (later cleared). League at 12 teams.",
    salaryNote:
      "WNBA max: $99,500 (no change). NBA lockout disputes settle in November. WNBA's tiny attention bump does not translate to revenue or salary structure. Players propose a new compensation model — owners reject. Overseas economy remains the financial lifeline.",
  },
  2012: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "433K HS girls play basketball. London Olympics: USA wins fifth straight gold. Title IX 40th anniversary — Obama administration commemorates with a White House event. NCAA tournament fully integrated; CBS/ESPN partnership stable.",
    mediaResearchEvent: "Olympics-year coverage spike (London)",
    mediaNote:
      "London Olympics. USA women gold; coverage spikes. Cooky 2012 data point: women's sports coverage actually LOWER than Olympic years 1992–2000 despite more women athletes than ever. Structural exclusion documented. WNBA viewership: 500K.",
    broadcastNote:
      "USA Basketball wins gold in London 86–50 over France. Indiana Fever win first WNBA championship — Tamika Catchings Finals MVP. UConn's Maya Moore is a WNBA MVP candidate. Brittney Griner's Baylor senior year approaches — the most-anticipated college player since Cheryl Miller.",
    salaryNote:
      "WNBA max: $105K — small CBA improvement. Brittney Griner's Baylor years bring outsized attention. Title IX 40th anniversary highlights the pipeline — but pro-salary structure has barely moved since 1997. Overseas play remains primary income for stars.",
  },
  2013: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "431K HS girls play basketball. NCAA at 1,030 women's programs. Title IX enforcement steady under Obama OCR. Schools become more responsive on facility parity; coaching pay remains wildly uneven (women's coaches earn 30–50% of men's at the same schools).",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership: 470K — slip continues. ESPN moves key games to ESPN3 (streaming only). Cooky data: 3.1%. NCAA tournament Final draws ~3.7M for UConn–Louisville. Brittney Griner enters the WNBA — Phoenix Mercury #1 overall pick.",
    broadcastNote:
      "Minnesota Lynx win second WNBA championship — Maya Moore Finals MVP. Brittney Griner enters the WNBA as the #1 overall pick by Phoenix. UConn wins NCAA title 93–60 over Louisville — Breanna Stewart, Kaleena Mosqueda-Lewis, Moriah Jefferson on the rise.",
    salaryNote:
      "WNBA max: $107K. Maya Moore — the best player in the world — earns $107K WNBA plus $1M+ in China (Shanxi). Brittney Griner signs a Russian off-season deal with UMMC Ekaterinburg for $1.5M+. Same skill tier as an NBA bench player earning ~$900K. Same sport.",
  },
  2014: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "429K HS girls play basketball. NCAA at 1,031 women's programs. The pipeline is stable but the pro tier is stagnating. Cooky-team 25-year update sets the year as a turning point in the academic record of women's sports coverage.",
    mediaResearchEvent: "Cooky 2014 25-year findings published",
    mediaNote:
      "Cooky, Messner & Musto publish their 25-year findings. Key finding: women's sports coverage is flat-to-declining despite Title IX producing 450K+ HS athletes. Media framing also worsens — women athletes increasingly described in terms of appearance and relationships rather than athletic performance. Broadcast gatekeepers — predominantly male — make active decisions to exclude.",
    broadcastNote:
      "Phoenix Mercury win WNBA championship — Diana Taurasi Finals MVP, her third title. UConn perfect 40–0 season — Breanna Stewart, Mosqueda-Lewis, Jefferson. Stewart wins NCAA Tournament Most Outstanding Player as a freshman. The Stewart-era UConn dynasty begins (will win 2014, 2015, 2016 NCAA titles).",
    nilPolicyEvent: "O'Bannon v. NCAA filed",
    nilNote:
      "Ed O'Bannon (former UCLA) sues the NCAA over use of his likeness in video games. District court rules NCAA's compensation rules violate antitrust law. Seeds the legal dismantling of amateurism. NCAA argues the 'student-athlete' model is educational; courts begin to disagree.",
    salaryNote:
      "WNBA max: $109K. NBA average: $6.0M. Gap: 55x. Turkish Fenerbahce, Russian UMMC Ekaterinburg, and Chinese Shanxi all pay WNBA starters $400K–$1.5M for off-season work. Maya Moore's overseas-to-WNBA ratio reaches 10:1.",
  },
  2015: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "430K HS girls play basketball. Title IX participation stable; NCAA programs continue slow growth. Title IX athletics enforcement focuses on scheduling parity and facilities; coaching-pay parity remains untouched.",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership: 360K. Cooky data: 3.4%. Minnesota Lynx win their third WNBA title. ESPN renews short-term deal. ESPN+ planning underway — would launch in 2018. NCAA tournament Final: UConn 63, Notre Dame 53.",
    broadcastNote:
      "Minnesota Lynx win third WNBA championship — Sylvia Fowles Finals MVP, Maya Moore regular-season MVP. UConn defeats Notre Dame 63–53 for NCAA title — Breanna Stewart Most Outstanding Player, her second straight NCAA title. The Lynx and UConn lead the era's two dynasties.",
    nilPolicyEvent: "O'Bannon — 9th Circuit ruling",
    nilNote:
      "Ninth Circuit upholds the NCAA antitrust violation but allows caps on education benefits. Partial victory. Establishes the legal framework that will fully break open in 2021. California legislators begin drafting state-level NIL bills — the first state Fair Pay to Play Act will be introduced in 2019.",
    salaryNote:
      "WNBA max: $109K (flat). Sue Bird, Diana Taurasi, Maya Moore overseas earnings exceed WNBA pay by 5–15x. O'Bannon's 9th Circuit ruling pushes the NCAA toward NIL concession. The college-amateur economic model is cracking; the WNBA's economic model is still locked.",
  },
  2016: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "432K HS girls play basketball. NCAA programs at 1,034. WNBA social-justice activism takes center stage — players become national civil-rights voices. Title IX harassment guidance later modified under DeVos draws controversy (rolled back 2017–18).",
    mediaResearchEvent: "WNBA social-justice season",
    mediaNote:
      "WNBA social-justice season. Players wear BLM shirts; refuse to talk about anything else in pressers. Media covers the protest more than the games — but builds new audience segments. Cooky data: 3.5%. WNBA viewership: 420K (recovery). Authenticity of player voices begins building a new audience base.",
    broadcastNote:
      "LA Sparks win WNBA championship — Nneka Ogwumike Finals MVP, Candace Parker regular-season MVP. Indiana Fever vs LA — Diana Taurasi's Phoenix knocked out. Rio Olympics: USA wins sixth straight gold 101–72 over Spain. UConn third straight NCAA title — Stewart third Most Outstanding Player.",
    nilPolicyEvent: "California Fair Pay to Play Act introduced",
    nilNote:
      "California SB 206 introduced — would allow college athletes in California to earn NIL income. NCAA threatens to ban California schools. Bill advances anyway. Signals federal inevitability. Florida, Colorado, New York begin drafting similar legislation.",
    salaryNote:
      "WNBA max: $113K. NBA's new TV deal explodes men's salaries — average jumps from $5.2M to $6.9M in one year. WNBA CBA gets tiny bump. Gap: 61x. NIL momentum builds — CA SB 206 advances through legislature despite NCAA threats.",
  },
  2017: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "433K HS girls play basketball. NIL legislation spreading state-by-state — FL, CO, NY, NJ introduce. NCAA fights but is losing political ground. Trump-administration DOE de-prioritizes Title IX athletics enforcement; reroutes attention to Title IX harassment policy.",
    mediaResearchEvent: null,
    mediaNote:
      "WNBA viewership: 400K — minor dip. Cooky data: 3.5% (flat). Minnesota Lynx win their fourth title. ESPN keeps deal but quietly moves more games to ESPN+ and ESPN3. Dallas Wings move to College Park Center; local broadcast deal improves. College star power: Kelsey Plum finishes at Washington as the NCAA Division I career scoring leader (3,527) — a record that reframes who gets called a 'household name' before the NIL era.",
    broadcastNote:
      "Minnesota Lynx win fourth WNBA championship in seven seasons — Sylvia Fowles Finals MVP, Maya Moore regular-season MVP. Breanna Stewart wins WNBA Rookie of the Year (drafted #1 by Seattle in 2016). Lynx era closing; Stewart era opening. South Carolina wins first NCAA title — Dawn Staley coach, A'ja Wilson MOP. Kelsey Plum drafted #1 by San Antonio Stars after rewriting the NCAA scoring book.",
    nilPolicyEvent: "Multi-state NIL legislation",
    nilNote:
      "Florida, Colorado, New York, and others follow California. The NCAA faces state-by-state legislation threatening inconsistent rules across jurisdictions. Federal solution increasingly necessary — but Congress will not act for years. NCAA internal NIL review begins.",
    salaryNote:
      "WNBA max: $113K (flat). Breanna Stewart — reigning WNBA champion and MVP — plays UMMC Ekaterinburg in off-season and earns $700K+ in Russia. Pattern: WNBA salary is 10–15% of an elite player's annual income. Overseas play is not a choice; it is the economic structure.",
  },
  2018: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "435K HS girls play basketball. NIL legislation now in 10+ states. NCAA Board of Governors votes to 'modernize' athlete-compensation rules — internal review starts. Pace glacial; clear the NCAA is buying time. Federal NIL legislation introduced (Booker, Murphy).",
    mediaResearchEvent: "ESPN+ launches",
    mediaNote:
      "WNBA viewership: 380K. ESPN+ launches April 2018 — some WNBA games move streaming-only. Mixed signal: more content overall, less linear visibility. Cooky data: 3.6%. Seattle Storm win the WNBA title — Breanna Stewart Finals MVP. Cathy Engelbert hired as WNBA Commissioner.",
    broadcastNote:
      "Seattle Storm win second championship — Breanna Stewart Finals MVP and regular-season MVP. Cathy Engelbert hired as WNBA Commissioner (first external hire, former Deloitte CEO). League stable at 12 teams. Stewart-era Seattle dynasty cresting. Notre Dame wins NCAA title over Mississippi State on Arike Ogunbowale's buzzer-beater.",
    nilPolicyEvent: "NCAA begins internal NIL review",
    nilNote:
      "NCAA Board of Governors votes to 'modernize' athlete-compensation rules. Progress glacial. Meanwhile European and international amateur athletes have no such restrictions — competitive disadvantage grows. The NCAA is buying time but losing it.",
    salaryNote:
      "WNBA max: $115K. Stewart's Russia salary at UMMC: $1.5M+. Engelbert hire signals professionalization push. CBA expires 2019; new negotiations loom. Players' union led by Nneka Ogwumike preparing aggressive new-deal posture.",
  },
  2019: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "437K HS girls play basketball. Trump-era DOE issues new Title IX harassment regulations (later rolled back). Athletics enforcement remains stagnant. Title IX participation pipeline stable but unable to translate into pro-tier economic parity.",
    mediaResearchEvent: "Cooky final 30-year study published",
    mediaNote:
      "FINAL COOKY DATA POINT: women's sports coverage 3.8% — LOWER than the 5.0% baseline in 1989. Study published with the conclusion: 'a choice, not a consequence.' Three decades of Title IX producing more athletes than ever. Three decades of Olympic dominance. Zero structural improvement in broadcast coverage.",
    broadcastNote:
      "Washington Mystics win first WNBA championship — Emma Meesseman Finals MVP, Elena Delle Donne regular-season MVP. CBA expires. Player union (led by Nneka Ogwumike, Layshia Clarendon, Sue Bird) prepares for negotiation — push for revenue share, travel parity, maternity, charter flights.",
    nilPolicyEvent: "California Fair Pay to Play Act signed",
    nilNote:
      "California SB 206 signed into law by Gov. Newsom (Sept 30) — effective January 2023. NCAA announces it will not ban California schools. Practical admission that NIL is inevitable. Multiple states accelerate their own bills. The NCAA's hand is forced.",
    salaryNote:
      "WNBA max: $117.5K. Brittney Griner's UMMC off-season: $1.5M (13x her WNBA pay). Maya Moore opts out of WNBA to focus on social-justice work (criminal-justice reform). CBA expires; negotiations begin. Players hold leverage from new social-justice profile.",
  },
  2020: {
    titleIxPolicyEvent: "New WNBA CBA + COVID-19",
    titleIxNote:
      "396K HS girls play basketball — COVID drops participation sharply. NEW WNBA CBA signed January 2020 — first major salary increase in league history. NCAA delays NIL implementation; pandemic disrupts spring sports. Title IX 48 years old.",
    mediaResearchEvent: "Bubble season — broadcast inflection",
    mediaNote:
      "BUBBLE INFLECTION POINT. ESPN broadcasts the full WNBA schedule in prime time for the first time. No fans (IMG Academy bubble, Bradenton FL). VIEWERSHIP UP to 440K — proves broadcast is the variable, not attendance or interest. Cooky data: 4.2%. The strongest single data point for the structural-exclusion argument.",
    broadcastNote:
      "BUBBLE SEASON. Seattle Storm win championship — Breanna Stewart Finals MVP. Played in Bradenton, FL bubble. Players led 'Vote Warnock' campaign (Atlanta Dream co-owner Kelly Loeffler ran against Warnock; Warnock won; Dream ownership later changed hands). USA Basketball's Olympic prep disrupted by pandemic — Tokyo Games postponed to 2021.",
    nilPolicyEvent: "NCAA delays NIL; pandemic disruption",
    nilNote:
      "NCAA delays NIL implementation to 2021. COVID cancels spring sports. Pandemic accelerates athlete advocacy — players use social media to organize. WNBA players' social-justice leadership raises visibility of women athletes as cultural voices and political organizers.",
    salaryNote:
      "NEW CBA — historic. Max salary nearly doubles from $117K to $215K. Revenue share rises to 20%. Travel, maternity, and a charter-flight pilot all improve. NBA average: $8M. Gap narrows to 37x — best since founding. Still: structural overseas economy unchanged for now.",
  },
  2021: {
    titleIxPolicyEvent: "NIL rights granted (June 30)",
    titleIxNote:
      "418K HS girls play basketball. NCAA v. ALSTON (SCOTUS, unanimous, June 21) — Kavanaugh concurrence eviscerates amateurism. NIL RIGHTS GRANTED June 30, 2021. Title IX intact; structural revolution arrives through antitrust law, not Title IX itself. College women athletes can now monetize name, image, likeness.",
    mediaResearchEvent: "NIL + social-media bypass",
    mediaNote:
      "NIL stars build direct social-media followings. Paige Bueckers, Angel Reese, Sabrina Ionescu — audiences pre-built. NCAA Tournament Final draws ~5M. Cooky data: 5.1% — finally back to the 1989 baseline after 32 years. Coverage infrastructure starts breaking down in players' favor.",
    broadcastNote:
      "Chicago Sky win first WNBA championship — Kahleah Copper Finals MVP. Candace Parker returns home to Chicago. NCAA Tournament: Stanford defeats Arizona 54–53 in the Final — Haley Jones Most Outstanding Player. NIL rights granted mid-summer; college market opens immediately. Brittney Griner leaves for Russia in October — last off-season.",
    nilPolicyEvent: "NIL rights granted — June 30, 2021",
    nilNote:
      "NCAA grants NIL rights effective immediately. Supreme Court unanimous in NCAA v. Alston (June 21). $50M+ in deals signed in year one. Women's basketball athletes among TOP earners immediately — larger social-media followings and broader lifestyle-brand appeal than male counterparts in some cases.",
    salaryNote:
      "WNBA max: $221,450 (first full new-CBA year). NIL market year one: ~$50M total; women's basketball share ~8%. Paige Bueckers, Sabrina Ionescu sign first major NIL deals. Brittney Griner plays UMMC Ekaterinburg; will be arrested in February 2022 — entire overseas economy will be re-examined.",
  },
  2022: {
    titleIxPolicyEvent: "Griner detained in Russia",
    titleIxNote:
      "441K HS girls play basketball. BRITTNEY GRINER ARRESTED Feb 17 at Moscow's Sheremetyevo Airport — cannabis-oil vape cartridges in luggage. Sentenced to 9 years in August. Released December 8 in a prisoner swap (for Viktor Bout). Detention exposes structural risk of the overseas economy; players, league, and government all reassess.",
    mediaResearchEvent: "NCAA tournament expansion + NIL stars",
    mediaNote:
      "ESPN dramatically expands NCAA Women's coverage. Clark/Reese/Bueckers rivalry generates social content that forces broadcast response. Coverage crosses 6% for the first time since Cooky's study began. Still: men's golf alone receives more TV time than all women's sports combined.",
    broadcastNote:
      "Las Vegas Aces win first WNBA championship — Chelsea Gray Finals MVP, A'ja Wilson regular-season MVP. NCAA Tournament: South Carolina defeats UConn 64–49 — Aliyah Boston Most Outstanding Player, Dawn Staley coach. Brittney Griner detained throughout the WNBA season; released in December via prisoner swap.",
    nilPolicyEvent: "First full NIL year — $1.2B market",
    nilNote:
      "NIL market explodes to $1.2B. Paige Bueckers (UConn), Haley Jones (Stanford), Aliyah Boston (South Carolina) among top earners. Key insight: women's basketball players have LARGER engaged social-media followings relative to sport popularity than men's equivalents. NIL reveals suppressed commercial value.",
    salaryNote:
      "NIL market matures — $1.2B; women's basketball share ~9%. WNBA max: $228K. Caitlin Clark earns est. $1.1M in college NIL. Disconnect: a college star earns 5x more via NIL than the WNBA maximum — creates perverse incentive to stay in college longer. League commits to charter flights to reduce overseas dependence.",
  },
  2023: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "447K HS girls play basketball. NIL maturing — collectives form at every school. NCAA still adjusting rules. Title IX 51. House Republicans propose a federal NIL bill (no action). Clark/Bueckers/Reese drive narrative around women's basketball as the cultural-economic peer of men's sports.",
    mediaResearchEvent: "22.7M NCAA Final — structural break",
    mediaNote:
      "STRUCTURAL BREAK. NCAA Final (LSU 102, Iowa 85) draws 9.9M viewers — most-watched women's basketball game to that point. WNBA viewership jumps 54% to 680K. Cooky-style coverage measurement projected ~8.4%. Social-media-driven NIL stars bypass broadcast gatekeepers entirely.",
    broadcastNote:
      "Las Vegas Aces repeat as WNBA champions — A'ja Wilson Finals MVP. NCAA Final: LSU defeats Iowa 102–85 — Angel Reese Most Outstanding Player, Kim Mulkey coach. Caitlin Clark loses but emerges as the dominant cultural figure of women's basketball. The Clark/Reese rivalry becomes the sport's marketing engine.",
    nilPolicyEvent: "NIL matures — Clark era begins",
    nilNote:
      "NIL market $2.3B. Caitlin Clark becomes the most valuable college athlete by some metrics — $3.4M estimated NIL value, more than 13x what she will earn as a WNBA rookie max. This inversion (college earns more than pro) is historically unprecedented and exposes the broken WNBA salary structure.",
    salaryNote:
      "WNBA max: $234,936. NIL market $2.3B; women's basketball share ~12%. Clark earns est. $3.4M in college NIL — more than 13 years of WNBA max salary. NCAA Women's Final 9.9M viewers. Stars enter pro league taking a pay cut of 98%. System inverted.",
  },
  2024: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "449K HS girls play basketball — 3.4x the Title IX baseline. NCAA continues NIL adjustments. House SETTLEMENT pending (NCAA v. House antitrust) — would create direct revenue share of $20M+/yr to college athletes. Title IX implications enormous: does revenue-share count toward Title IX equity?",
    mediaResearchEvent: "New $2.2B WNBA media deal",
    mediaNote:
      "COVERAGE BREAKS DOUBLE DIGITS for the first time in 35 years of Cooky-style data. New WNBA media deal: ESPN, Amazon Prime, NBC. $200M/year vs prior $60M/year — 3.3x increase. NBC returns to women's basketball after decades. NCAA Final 22.7M viewers — beats NBA Finals Game 4. The audience was always there.",
    broadcastNote:
      "New York Liberty win first WNBA championship — Jonquel Jones Finals MVP, A'ja Wilson regular-season MVP (back-to-back). NCAA Final: South Carolina defeats Iowa 87–75 — Kamilla Cardoso Most Outstanding Player. Caitlin Clark drafted #1 by Indiana Fever. Rookie-season ratings surge — WNBA average jumps to 1.19M/game.",
    nilPolicyEvent: "Clark turns pro — NIL-to-WNBA inversion exposed",
    nilNote:
      "Clark's WNBA rookie salary: $76,296 base. Her NIL college value: ~$3.4M (On3). Players now face genuine financial disincentive to turn professional. WNBA responds: new $2.2B media deal announced. Clark's jersey outsells every NBA player for portions of the season. New CBA negotiations begin with players holding unprecedented leverage.",
    salaryNote:
      "Clark WNBA rookie salary: $76,296 base + ~$338K total with incentives. NIL college value (On3 estimate): $3.4M/yr. 22.7M watch NCAA Final. New $2.2B WNBA media deal announced. NIL market $2.8B; women's basketball share ~14%. Gap to NBA average: 43x. The economic shift begins.",
  },
  2025: {
    titleIxPolicyEvent: null,
    titleIxNote:
      "PROJECTED. 452K HS girls play basketball. NCAA House settlement likely active — $20M/yr direct payments to college athletes. Title IX compliance implications still being adjudicated (does revenue-share count toward Title IX equity?). Federal NIL bill remains stalled in Congress.",
    mediaResearchEvent: "New $2.2B WNBA deal begins partial rollout",
    mediaNote:
      "PROJECTED. New WNBA media deal partial rollout. Amazon Prime adds WNBA package; NBC airs Saturday games — first time women's basketball in that slot since the 1990s. Coverage projected ~14%. NCAA Final projected ~26M viewers. Cooky-style measurement obsolete; new tracking methods needed for the streaming era.",
    broadcastNote:
      "PROJECTED. Golden State Valkyries debut — immediate sellout season. WNBA at 13 teams (will be 16 by 2026). Caitlin Clark, A'ja Wilson, Paige Bueckers (now WNBA), Angel Reese drive league. NCAA Final projected ~26M viewers. New CBA negotiations active throughout the season.",
    nilPolicyEvent: "NIL integration into WNBA marketing model",
    nilNote:
      "PROJECTED. WNBA CBA expires. Players' union negotiating from a historically strong position — record viewership, record merchandise, $2.2B media deal. Push for 50% revenue share. NIL model becoming template for WNBA marketing partnerships. Stars enter the league with existing commercial platforms — changes team/player power dynamic permanently.",
    salaryNote:
      "PROJECTED. WNBA max projected $260K. New media-deal revenue begins flowing. CBA discussions intensify. Players union targets 50% revenue share (current NBA rate). If achieved: max salary could reach $400–500K within three years. NIL market projected $3.2B; women's basketball share ~16%.",
  },
  2026: {
    titleIxPolicyEvent: "WNBA expands to 16 teams",
    titleIxNote:
      "PROJECTED. 455K HS girls play basketball. Title IX 54. NCAA House settlement fully active. Federal NIL framework increasingly likely. WNBA expansion teams (Portland Trail Blazers and Toronto) debut — pipeline finally feeding 16 pro destinations. First time at 16 teams since 2000.",
    mediaResearchEvent: "Full $2.2B media deal active",
    mediaNote:
      "PROJECTED. Full $2.2B WNBA deal active. 16-team league. Coverage projected ~18% — still below 50% proportional representation but historic improvement. NCAA Final projected ~30M viewers. The 50-year gap between Title IX pipeline and broadcast infrastructure begins to close in meaningful ways.",
    broadcastNote:
      "PROJECTED. Full $2.2B media deal active. Portland and Toronto expansion teams debut — 16 teams. NCAA Final projected ~30M viewers — same magnitude as NBA Finals. New WNBA CBA expected. Caitlin Clark, A'ja Wilson, Paige Bueckers form the next generation's marquee class.",
    nilPolicyEvent: "New CBA expected; broadcast deal fully active",
    nilNote:
      "PROJECTED. If new CBA achieved with 50% revenue share and $2.2B deal fully active: WNBA max salary could reach $400K–$600K. Overseas necessity dissolves for the first time in league history. Career migration reversed. The infrastructure gap that existed since 1972 begins — for the first time — to close in meaningful economic terms.",
    salaryNote:
      "PROJECTED. New CBA expected. $2.2B deal fully active. Conservative projection: max salary $310K. Optimistic: $500K+. NIL market projected $3.6B; women's basketball share ~17%. Gap to NBA average still likely 35–40x but trajectory changing for the first time in league history.",
  },
};

/**
 * Apply the STORIES table to a row map keyed by year (the shape build-data.mjs
 * uses internally before serialization). Overwrites narrative fields only;
 * numeric fields and any nested arrays (cultureItems, performanceMilestones)
 * are left untouched.
 */
export function applyStoriesToByYear(byYear) {
  let applied = 0;
  for (const [year, row] of byYear.entries()) {
    const story = STORIES[year];
    if (!story) continue;
    row.titleIxPolicyEvent = story.titleIxPolicyEvent ?? null;
    row.titleIxNote = story.titleIxNote ?? null;
    row.mediaResearchEvent = story.mediaResearchEvent ?? null;
    row.mediaNote = story.mediaNote ?? null;
    row.broadcastNote = story.broadcastNote ?? null;
    row.salaryNote = story.salaryNote ?? null;
    row.nilPolicyEvent = story.nilPolicyEvent ?? null;
    row.nilNote = story.nilNote ?? null;
    applied++;
  }
  return applied;
}

/**
 * Stand-alone mode: patch an existing data/timeline.json in place. Useful
 * when only the narrative needs refreshing and the CSVs aren't changing.
 */
function patchTimelineJson() {
  const raw = fs.readFileSync(OUT, "utf8");
  const parsed = JSON.parse(raw);
  const timeline = parsed.timeline;
  let applied = 0;

  for (const row of timeline) {
    const story = STORIES[row.year];
    if (!story) {
      console.warn(`No story for year ${row.year}`);
      continue;
    }
    row.titleIxPolicyEvent = story.titleIxPolicyEvent ?? null;
    row.titleIxNote = story.titleIxNote ?? null;
    row.mediaResearchEvent = story.mediaResearchEvent ?? null;
    row.mediaNote = story.mediaNote ?? null;
    row.broadcastNote = story.broadcastNote ?? null;
    row.salaryNote = story.salaryNote ?? null;
    row.nilPolicyEvent = story.nilPolicyEvent ?? null;
    row.nilNote = story.nilNote ?? null;
    applied++;
  }

  parsed.generated = new Date().toISOString();
  parsed.storyRevision = "2026-05-12 — full-report refresh";

  fs.writeFileSync(OUT, JSON.stringify(parsed, null, 2) + "\n", "utf8");
  console.log(
    `Wrote ${OUT} with story content for ${applied}/${Object.keys(STORIES).length} years.`
  );
}

// Run as a script when invoked directly: `node scripts/build-stories.mjs`.
const isMain =
  import.meta.url === `file://${process.argv[1]}` ||
  import.meta.url.endsWith(path.basename(process.argv[1] || ""));
if (isMain) {
  patchTimelineJson();
}
