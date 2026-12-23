// Each row is English, Simplified Chinese, Traditional Chinese, then Japanese.
// Gallery keys follow the photo filenames so the exhibition can be reordered.
const photos = {
  'projects/forbidden-fruit/gallery/01': [
    'A gold wire apple frames a glossy pink oval on a small plinth marked Forbidden Fruit.',
    '金色线条勾出苹果轮廓，包住粉色亮面椭圆体。底座上写着 Forbidden Fruit。',
    '金色線條勾出蘋果輪廓，包住粉色亮面橢圓體。底座上寫著 Forbidden Fruit。',
    '金色の線でかたどったリンゴの中に、光沢のあるピンクの楕円体。台座には「Forbidden Fruit」の文字。'],
  'projects/forbidden-fruit/gallery/02': [
    'Two index fingers reach in from opposite sides to touch the pink apple.',
    '两只手从左右伸来，食指分别抵住粉色苹果的两侧。',
    '兩隻手從左右伸來，食指分別抵住粉色蘋果的兩側。',
    '左右から伸びた人差し指が、ピンクのリンゴの両側に触れる。'],
  'projects/forbidden-fruit/gallery/03': [
    'A pink sphere hangs from a gold band around the palm, beside a pointed ring.',
    '粉色球体悬在金色掌环下方，一旁的指环伸出尖针。',
    '粉色球體懸在金色掌環下方，一旁的指環伸出尖針。',
    '手のひらを囲む金色のバンドからピンクの球が下がり、隣の指輪からは針が伸びる。'],
  'projects/forbidden-fruit/gallery/04': [
    'The rounded pink form presses against both sides of the wire apple.',
    '圆鼓的粉色球体紧贴苹果形框架的两侧。',
    '圓鼓的粉色球體緊貼蘋果形框架的兩側。',
    'ふくらんだピンクの球体が、リンゴ形の枠の両側にぴたりと接する。'],
  'projects/forbidden-fruit/gallery/05': [
    'Two people wear angular gold rings whose sharp tips point towards the apple between them.',
    '两人各戴一枚金色指环，折角长针指向中间的苹果。',
    '兩人各戴一枚金色指環，折角長針指向中間的蘋果。',
    '二人の指輪から折れ曲がった金色の針が伸び、中央のリンゴに向かい合う。'],
  'projects/forbidden-fruit/gallery/06': [
    'A hand crosses the model’s forehead, suspending the pink apple over one eye.',
    '模特抬手横在额前，手上悬着的粉色苹果遮住一只眼睛。',
    '模特兒抬手橫在額前，手上懸著的粉色蘋果遮住一隻眼睛。',
    '額にかざした手からピンクのリンゴが下がり、片目を隠している。'],
  'projects/forbidden-fruit/gallery/07': [
    'The model studies the apple above an open palm as a needle extends towards it from a finger.',
    '模特凝视掌心上方的苹果，指尖伸出的针正对着它。',
    '模特兒凝視掌心上方的蘋果，指尖伸出的針正對著它。',
    '開いた手の上のリンゴを見つめるモデル。指から伸びた針がリンゴに向く。'],
  'projects/forbidden-fruit/gallery/08': [
    'A smiling model holds the plinth of the pink apple at mouth level.',
    '微笑的模特捏着底座，将粉色苹果举到唇边。',
    '微笑的模特兒捏著底座，將粉色蘋果舉到唇邊。',
    'ほほ笑むモデルが台座をつまみ、ピンクのリンゴを口元に掲げる。'],
  'projects/forbidden-fruit/gallery/09': [
    'Two faces nearly touch. A gold point on a ring comes close to the lips beside the apple.',
    '两张脸几乎贴在一起，苹果旁的金色指环伸出尖针，逼近嘴唇。',
    '兩張臉幾乎貼在一起，蘋果旁的金色指環伸出尖針，逼近嘴唇。',
    '二人の顔が触れそうな距離まで近づき、リンゴの傍らで指輪の針先が唇に迫る。'],

  'projects/am-i-lost/gallery/01': [
    'Crossed arms frame a silver cuff with red and blue points along one edge.',
    '双臂交叠，银色腕饰的一侧伸出红蓝相间的尖刺。',
    '雙臂交疊，銀色腕飾的一側伸出紅藍相間的尖刺。',
    '交差する腕の間に、縁に赤と青の突起が並ぶ銀色のカフが見える。'],
  'projects/am-i-lost/gallery/02': [
    'A zigzag of silver bars spans one palm. A metal fingertip frames the model’s eye.',
    '银色细杆在掌心折成锯齿形，另一只手的金属指套贴近眼角。',
    '銀色細桿在掌心折成鋸齒形，另一隻手的金屬指套貼近眼角。',
    '銀色の棒が手のひらをジグザグに横切り、もう一方の手の金属製の指飾りが目元に添えられる。'],
  'projects/am-i-lost/gallery/03': [
    'The model leans forward, wearing a broad silver collar and a white wrap at the waist.',
    '模特微微前倾，颈上戴着宽幅银色颈饰，腰间围着白布。',
    '模特兒微微前傾，頸上戴著寬幅銀色頸飾，腰間圍著白布。',
    '幅広の銀色の首飾りを着け、腰に白い布を巻いて前かがみになるモデル。'],
  'projects/am-i-lost/gallery/04': [
    'Red branches cross the chest. Red and silver loops curl around the opposite shoulder.',
    '红色枝杈横贯胸前，另一侧肩头盘绕着红色和银色的圆环。',
    '紅色枝杈橫貫胸前，另一側肩頭盤繞著紅色和銀色的圓環。',
    '赤い枝状の装身具が胸を横切り、反対の肩には赤と銀の輪が重なる。'],
  'projects/am-i-lost/gallery/05': [
    'The model looks down at red, vein-like strands climbing from the ribs to the shoulder.',
    '模特低头看着血管般的红色细枝从肋下攀向肩头。',
    '模特兒低頭看著血管般的紅色細枝從肋下攀向肩頭。',
    '脇腹から肩へと血管のように広がる赤い線を、モデルが見下ろす。'],
  'projects/am-i-lost/gallery/06': [
    'A three-quarter view shows the silver shoulder loop alongside the red chest piece.',
    '模特侧身站立，肩上的银色圆环与胸前的红色枝杈同时入镜。',
    '模特兒側身站立，肩上的銀色圓環與胸前的紅色枝杈同時入鏡。',
    '斜めから見た肩の銀色の輪と、胸元に枝分かれする赤い装身具。'],
  'projects/am-i-lost/gallery/07': [
    'With head bowed and hands behind the back, the model shows the full curve of the collar.',
    '模特低头，双手背在身后，露出颈饰完整的弧线。',
    '模特兒低頭，雙手背在身後，露出頸飾完整的弧線。',
    'うつむいて両手を背に回したモデルの首元に、首飾りの弧がくっきりと浮かぶ。'],
  'projects/am-i-lost/gallery/08': [
    'In profile, the model raises both red and blue wrist pieces beneath the openwork collar.',
    '模特侧身抬手，两只红蓝腕饰靠近镂空颈饰的下沿。',
    '模特兒側身抬手，兩隻紅藍腕飾靠近鏤空頸飾的下緣。',
    '横向きのモデルが両腕を上げ、透かしの首飾りの下に赤と青のカフが並ぶ。'],
  'projects/am-i-lost/gallery/09': [
    'Fingertips rest against the lower rim of a collar filled with branching silver lines.',
    '指尖搭在颈饰下沿，银色线条在两道弧线间分岔。',
    '指尖搭在頸飾下緣，銀色線條在兩道弧線間分岔。',
    '首飾りの下の縁に指先が触れ、二本の弧の間で銀色の線が枝分かれする。'],
  'projects/am-i-lost/gallery/10': [
    'Wearing a wide silver collar, the model holds a metal-clad fingertip to the lips.',
    '模特戴着宽幅银色颈饰，将套着金属指饰的手指竖在唇前。',
    '模特兒戴著寬幅銀色頸飾，將套著金屬指飾的手指豎在唇前。',
    '幅広の銀色の首飾りを着けたモデルが、金属の指飾りを唇に当てる。'],
  'projects/am-i-lost/gallery/11': [
    'Crossed wrists show the smooth and branching sides of the cuffs beneath the silver collar.',
    '双腕交叉在银色颈饰下方，一侧腕饰光滑，另一侧长出细密枝杈。',
    '雙腕交叉在銀色頸飾下方，一側腕飾光滑，另一側長出細密枝杈。',
    '銀色の首飾りの下で手首を交差させ、カフの滑らかな面と枝分かれした面を見せる。'],
  'projects/am-i-lost/gallery/12': [
    'A model in black trousers walks the runway wearing the red chest piece and matching cuffs.',
    '模特穿着黑色长裤走上伸展台，佩戴红色胸饰和配套腕饰。',
    '模特兒穿著黑色長褲走上伸展台，佩戴紅色胸飾和配套腕飾。',
    '黒いパンツに赤い胸飾りとカフを合わせてランウェイを歩くモデル。'],
  'projects/am-i-lost/gallery/13': [
    'The model faces the audience under purple light, red branches sweeping up one shoulder.',
    '紫色灯光下，模特面向观众站定，红色枝杈向一侧肩头延伸。',
    '紫色燈光下，模特兒面向觀眾站定，紅色枝杈向一側肩頭延伸。',
    '紫の照明の下、片方の肩まで伸びる赤い胸飾りを着けて客席を向くモデル。'],
  'projects/am-i-lost/gallery/14': [
    'Backstage, a model wearing the red chest piece stands beside a mirror.',
    '后台，佩戴红色胸饰的模特站在镜旁。',
    '後台，佩戴紅色胸飾的模特兒站在鏡旁。',
    '舞台裏で、赤い胸飾りを着けたモデルが鏡の傍らに立つ。'],
  'projects/am-i-lost/gallery/15': [
    'Red and blue screens announce the 2021 graduation show in Chinese and English.',
    '红蓝两块屏幕以中英文展示 2021 届毕业设计作品秀的标题。',
    '紅藍兩塊螢幕以中英文展示 2021 屆畢業設計作品秀的標題。',
    '赤と青のスクリーンに、2021年卒業制作ショーのタイトルが中国語と英語で映る。'],
  'projects/am-i-lost/gallery/16': [
    'Two lines of models meet on a white runway between red and blue screens.',
    '红蓝屏幕之间，两列模特在白色伸展台上交会。',
    '紅藍螢幕之間，兩列模特兒在白色伸展台上交會。',
    '赤と青のスクリーンの間に延びる白いランウェイで、二列のモデルがすれ違う。'],
  'projects/am-i-lost/gallery/17': [
    'A web of red and blue branches arches over a polished cuff in a display case.',
    '展柜里，红蓝交织的枝杈在抛光金属腕饰上方拱起。',
    '展櫃裡，紅藍交織的枝杈在拋光金屬腕飾上方拱起。',
    '展示ケースの中で、赤と青の枝が磨かれた金属のカフの上にアーチを描く。'],
  'projects/am-i-lost/gallery/18': [
    'Two cuffs on display, the nearest showing strands that shift from dark blue to pink.',
    '两只腕饰并排展出，前景的细枝从深蓝渐变成粉色。',
    '兩隻腕飾並排展出，前景的細枝從深藍漸變成粉色。',
    '二つのカフが並び、手前の細い枝は濃い青からピンクへと色を変える。'],

  'projects/dantes-game/gallery/01': [
    'A performer in a black bodysuit runs clutching two large white forms.',
    '一名穿黑色连体衣的表演者抱着两件白色造型道具奔跑。',
    '一名穿黑色連身衣的表演者抱著兩件白色造型道具奔跑。',
    '黒い全身タイツの演者が、大きな白いパーツを二つ抱えて走る。'],
  'projects/dantes-game/gallery/02': [
    'Four performers in black line up, with white pieces on the shoulders, hips or face.',
    '四名黑衣表演者排成一行，白色部件分别出现在肩部、臀部和脸上。',
    '四名黑衣表演者排成一行，白色部件分別出現在肩部、臀部和臉上。',
    '黒衣の演者四人が並び、肩や腰、顔に付けた白いパーツが浮かび上がる。'],
  'projects/dantes-game/gallery/03': [
    'A lone figure stands in profile with a white shell projecting from the hips.',
    '表演者独自侧身站立，白色外壳从臀部向外凸起。',
    '表演者獨自側身站立，白色外殼從臀部向外凸起。',
    '一人たたずむ演者を横から見ると、腰の白いパーツが後ろへ張り出している。'],
  'projects/dantes-game/gallery/04': [
    'One performer reaches after another while carrying white body pieces.',
    '一人抱着白色身体部件，向跑在前方的另一人伸手。',
    '一人抱著白色身體部件，向跑在前方的另一人伸手。',
    '白いパーツを抱えた演者が、前を走る相手に手を伸ばす。'],
  'projects/dantes-game/gallery/05': [
    'Two figures face each other. A white bar crosses the eyes of the one in the distance.',
    '两人相对而立，远处的人眼前横着一道白色细杆。',
    '兩人相對而立，遠處的人眼前橫著一道白色細桿。',
    '二人が向かい合い、奥の演者の目元を白い棒が横切る。'],
  'projects/dantes-game/gallery/06': [
    'One performer raises both arms while the others crouch, bow or sit against a white wall.',
    '一人高举双臂，其余三人在白墙前蹲下、垂首或坐着。',
    '一人高舉雙臂，其餘三人在白牆前蹲下、垂首或坐著。',
    '一人が両腕を上げ、白い壁の前で残りの三人はしゃがみ、うなだれ、座り込む。'],
  'projects/dantes-game/gallery/07': [
    'Three performers sprint across the white space with straps trailing from a loose body piece.',
    '三名表演者在白色空间里追逐，手中道具的绑带拖在身后。',
    '三名表演者在白色空間裡追逐，手中道具的綁帶拖在身後。',
    '白い空間で三人が追いかけ合い、手にしたパーツのベルトが後ろになびく。'],
  'projects/dantes-game/gallery/08': [
    'One performer holds another from behind. A white crescent tilts across the black hood.',
    '一人从身后抱住另一人，白色月牙形部件斜挂在黑色头套上。',
    '一人從身後抱住另一人，白色月牙形部件斜掛在黑色頭套上。',
    '一人がもう一人を後ろから抱え、黒い頭巾の上で白い三日月形のパーツが傾く。'],
  'projects/dantes-game/gallery/09': [
    'Full-length front view of the white face and shoulder pieces, waist straps and sandals.',
    '正面全身照展示白色面饰、肩部装置、腰带和凉鞋。',
    '正面全身照展示白色面飾、肩部裝置、腰帶和涼鞋。',
    '正面から見た全身。白い顔と肩のパーツ、腰のベルト、サンダルが見える。'],
  'projects/dantes-game/gallery/10': [
    'From behind, white shells cover the upper arms and run from the waist to the knees.',
    '从背后看，白色外壳包住上臂，另一组从腰部延伸到膝盖。',
    '從背後看，白色外殼包住上臂，另一組從腰部延伸到膝蓋。',
    '背面から見ると、白いパーツが両腕の上部と腰から膝までを覆っている。'],
  'projects/dantes-game/gallery/11': [
    'The model lowers the head between sculpted white shoulders held by black straps.',
    '模特垂下头，两侧白色肩甲由黑色绑带固定。',
    '模特兒垂下頭，兩側白色肩甲由黑色綁帶固定。',
    'うつむくモデルの両肩に、黒いベルトで白い立体パーツが固定されている。'],
  'projects/dantes-game/gallery/12': [
    'Two fitted white panels follow the hips and taper towards the knees.',
    '两片白色外壳顺着臀部曲线向下延伸，至膝盖处逐渐收窄。',
    '兩片白色外殼順著臀部曲線向下延伸，至膝蓋處逐漸收窄。',
    '左右の白いパネルが腰の曲線に沿い、膝に向かって細くなる。'],
  'projects/dantes-game/gallery/13': [
    'An angled view shows the gap between a curved shoulder piece and the model’s arm.',
    '斜侧面可见弧形肩饰与手臂之间的空隙。',
    '斜側面可見弧形肩飾與手臂之間的空隙。',
    '斜めから見た、湾曲した肩のパーツと腕の間の隙間。'],
  'projects/dantes-game/gallery/14': [
    'In profile, white pieces trace the jaw, shoulder, waist and foot.',
    '侧身站立时，白色部件勾勒出下颌、肩、腰和脚的轮廓。',
    '側身站立時，白色部件勾勒出下顎、肩、腰和腳的輪廓。',
    '横から見ると、白いパーツがあご、肩、腰、足の輪郭をなぞる。'],
  'projects/dantes-game/gallery/15': [
    'A white sphere covers each eye. Two curved strips frame the jaw.',
    '两颗白球分别挡住双眼，两道弧形白条沿下颌延伸。',
    '兩顆白球分別擋住雙眼，兩道弧形白條沿下顎延伸。',
    '二つの白い球が両目を覆い、細い白い曲線があごを縁取る。'],

  'projects/peeping/gallery/01': [
    'Two hands hold a square of white paper folded in layers towards the centre.',
    '双手捧着一块方形白纸，层叠的折痕向中心收拢。',
    '雙手捧著一塊方形白紙，層疊的摺痕向中心收攏。',
    '両手に持った正方形の白い紙。幾重もの折り目が中央に集まる。'],
  'projects/peeping/gallery/02': [
    'A viewer raises the folded square to one eye, opening a spiral in its centre.',
    '观看者把方形折纸举到眼前，中心旋开一个小孔。',
    '觀看者把方形摺紙舉到眼前，中心旋開一個小孔。',
    '見る人が四角い折り紙を片目にかざすと、中央に渦巻き状の穴が開く。'],
  'projects/peeping/gallery/03': [
    'In profile, a white disc of folded paper sits upright against the back of the head.',
    '从侧面看，白色折纸圆盘竖直贴在后脑。',
    '從側面看，白色摺紙圓盤豎直貼在後腦。',
    '横から見た、後頭部に沿って垂直に立つ白い折り紙の円盤。'],
  'projects/peeping/gallery/04': [
    'The pleated disc tilts out horizontally behind the wearer’s head.',
    '褶皱圆盘翻转过来，从佩戴者脑后水平伸出。',
    '褶皺圓盤翻轉過來，從佩戴者腦後水平伸出。',
    'ひだのある円盤が傾き、後頭部から水平に張り出す。'],
  'projects/peeping/gallery/05': [
    'A viewer peers through a spiral of paper at the white headpiece across the room.',
    '观看者透过螺旋状纸孔，望向远处的白色头饰。',
    '觀看者透過螺旋狀紙孔，望向遠處的白色頭飾。',
    '見る人が渦巻き状に開いた紙の穴から、離れた位置にある白い髪飾りをのぞく。'],
  'projects/peeping/gallery/06': [
    'The paper square closes in front of the viewer’s eye. The wearer still faces away.',
    '眼前的方形折纸已合拢，远处的佩戴者仍背对观看者。',
    '眼前的方形摺紙已合攏，遠處的佩戴者仍背對觀看者。',
    '目の前の四角い折り紙は閉じ、奥の人物は背を向けたまま。'],
  'projects/peeping/gallery/07': [
    'Seen from behind, a band of white diamond folds spans the wearer’s dark hair.',
    '从背后看，一排白色菱形褶皱横贯黑发。',
    '從背後看，一排白色菱形褶皺橫貫黑髮。',
    '後ろ姿の黒髪を、白いひし形のひだが横切る。'],

  'projects/other/jump-and-dance': [
    'Three views of a leaping rabbit built from thin, offset gold layers.',
    '金色薄片错落层叠成一只腾跃的兔子，图中展示三个角度。',
    '金色薄片錯落層疊成一隻騰躍的兔子，圖中展示三個角度。',
    '薄い金色の板をずらして重ねた、跳ねるウサギを三方向から見た図。'],
  'projects/other/lipsticks': [
    'A black and gold lipstick shown closed, open and separated into threaded parts.',
    '黑金色口红的闭合、开启状态，以及带螺纹的拆解部件。',
    '黑金色口紅的閉合、開啟狀態，以及帶螺紋的拆解部件。',
    '黒と金の口紅を閉じた状態、開けた状態、ねじ式の部品に分けた状態で示した図。'],
  'projects/other/silver-bullet': [
    'A silver bullet-shaped case splits at the tip to reveal red and ivory lipstick halves.',
    '银色子弹形外壳从顶端分开，露出红色和象牙白色的两半膏体。',
    '銀色子彈形外殼從頂端分開，露出紅色和象牙白色的兩半膏體。',
    '弾丸の形をした銀色のケースの先端が二つに開き、赤とアイボリーの二色の口紅がのぞく。'],

  'commercial/black-cat/cover': [
    'A black cat earring peeks over a silver star, its curled tail dangling below.',
    '黑猫耳环从银色星星上方探出头，卷曲的尾巴垂在下方。',
    '黑貓耳環從銀色星星上方探出頭，捲曲的尾巴垂在下方。',
    '銀色の星から黒猫が顔を出し、丸まったしっぽが下に垂れるイヤリング。'],
  'commercial/cap/cover': [
    'A washed red trucker cap with cream mesh, embroidered lettering and a curved brim.',
    '水洗红色卡车帽配米白网布，帽冠绣有字母，帽檐向下弯曲。',
    '水洗紅色卡車帽配米白網布，帽冠繡有字母，帽簷向下彎曲。',
    '洗いをかけた赤いキャップに生成りのメッシュ、刺繍のロゴ、湾曲したつば。'],
  'commercial/cap/detail': [
    'A round baseball patch interrupts the rows of white stitching on the red brim.',
    '红色帽檐上，圆形棒球绣章盖住几排白色缝线。',
    '紅色帽簷上，圓形棒球繡章蓋住幾排白色縫線。',
    '赤いつばに白いステッチが何列も走り、その上に野球ボールの丸いワッペンが重なる。'],
  'commercial/cap/front': [
    'Front of the red cap with the words BeJustHug BJHG and Wear for Fun embroidered in white.',
    '红色帽冠正面绣着白色的 BeJustHug BJHG 和 Wear for Fun 字样。',
    '紅色帽冠正面繡著白色的 BeJustHug BJHG 和 Wear for Fun 字樣。',
    '赤いキャップの正面に白い刺繍で「BeJustHug BJHG」と「Wear for Fun」。'],
  'commercial/cap/right': [
    'Side view of the cap showing cream mesh panels, red seams and an adjustable back strap.',
    '侧面可见米白色网布、红色接缝和后方调节带。',
    '側面可見米白色網布、紅色接縫和後方調節帶。',
    '横から見た生成りのメッシュ、赤い縫い目、後ろの調節ベルト。'],

  'commercial/dunhuang/1': [
    'A printed scroll unfurls amid floating game pieces and a red die.',
    '印有图案的卷轴在空中展开，周围散落着彩色棋子和一颗红骰子。',
    '印有圖案的卷軸在空中展開，周圍散落著彩色棋子和一顆紅骰子。',
    '宙に広がる絵巻物を、色とりどりの駒と赤いサイコロが取り囲む。'],
  'commercial/dunhuang/2': [
    'A red die falls from a hand towards the illustrated board and four coloured counters.',
    '一颗红骰子从手中落下，下方是彩绘棋盘和四枚彩色棋子。',
    '一顆紅骰子從手中落下，下方是彩繪棋盤和四枚彩色棋子。',
    '絵柄の入った盤と四色の駒の上に、手から赤いサイコロが落ちる。'],
  'commercial/dunhuang/3': [
    'A scroll drapes over the edge of a table beside a red box marked Happy New Year in Chinese.',
    '卷轴从桌沿垂下，旁边立着印有「新春快乐」的红色礼盒。',
    '卷軸從桌沿垂下，旁邊立著印有「新春快樂」的紅色禮盒。',
    '机の縁から垂れる巻物の隣に、「新春快樂」と書かれた赤い箱が立つ。'],
  'commercial/dunhuang/4': [
    'A player in red lifts a green game piece above the board.',
    '身穿红衣的玩家从棋盘上拿起一枚绿色棋子。',
    '身穿紅衣的玩家從棋盤上拿起一枚綠色棋子。',
    '赤い服のプレイヤーが緑色の駒を盤の上に持ち上げる。'],
  'commercial/dunhuang/5': [
    'Turquoise paths wind around red, yellow, blue and green pieces on the board.',
    '青绿色棋道蜿蜒交错，围绕着红、黄、蓝、绿四枚棋子。',
    '青綠色棋道蜿蜒交錯，圍繞著紅、黃、藍、綠四枚棋子。',
    '赤、黄、青、緑の駒を囲むように、青緑のマスが盤上を巡る。'],
  'commercial/dunhuang/6': [
    'Four coloured pieces and a red die rest on folded red fabric against a printed scroll.',
    '四枚彩色棋子和一颗红骰子摆在折叠的红布上，背后是彩印卷轴。',
    '四枚彩色棋子和一顆紅骰子擺在摺疊的紅布上，背後是彩印卷軸。',
    '絵巻物を背に、畳んだ赤い布の上に四色の駒と赤いサイコロが並ぶ。'],

  'commercial/of-hunger-gray/1': [
    'Two silver earphones taper to faceted grey zircon stones.',
    '一对银色耳机的末端镶着多面切割的灰锆石。',
    '一對銀色耳機的末端鑲著多面切割的灰鋯石。',
    '銀色のイヤホンの先端に、多面カットのグレージルコンが輝く。'],
  'commercial/of-hunger-gray/2': [
    'Front and back views of the grey zircon earphones show the curved clip and speaker.',
    '灰锆石耳机正反面，可见弧形耳夹和扬声器。',
    '灰鋯石耳機正反面，可見弧形耳夾和揚聲器。',
    'グレージルコンのイヤホンの表と裏。湾曲したクリップとスピーカーが見える。'],
  'commercial/of-hunger-gray/EN2': [
    'Grey zircon earphones sit in an open oval case lined in vivid green.',
    '灰锆石耳机收在打开的椭圆形盒中，内衬为荧光绿。',
    '灰鋯石耳機收在打開的橢圓形盒中，內襯為螢光綠。',
    '開いた楕円形のケース。鮮やかな緑の内側にグレージルコンのイヤホンが収まる。'],
  'commercial/of-hunger-gray/EN3': [
    'A model in a lime green top faces forward with grey zircon earphones clipped to both ears.',
    '身穿亮绿色上衣的模特面向镜头，双耳夹着灰锆石耳机。',
    '身穿亮綠色上衣的模特兒面向鏡頭，雙耳夾著灰鋯石耳機。',
    '黄緑色の服を着たモデルが、両耳にグレージルコンのイヤホンを着けて正面を向く。'],
  'commercial/of-hunger-gray/EN': [
    'A side view shows the grey zircon earpiece curving around the outer ear.',
    '侧面可见灰锆石耳机沿耳廓弯曲贴合。',
    '側面可見灰鋯石耳機沿耳廓彎曲貼合。',
    '耳の縁に沿ってカーブするグレージルコンのイヤホンを横から見たところ。'],
  'commercial/of-hunger-tiger/1': [
    'Two golden brown tiger’s eye stones sit in angular silver earphone mounts.',
    '两颗金棕色虎眼石嵌在棱角分明的银色耳机托架上。',
    '兩顆金棕色虎眼石嵌在稜角分明的銀色耳機托架上。',
    'イヤホンの角張った銀色の台座に、金褐色のタイガーアイが二つ収まる。'],
  'commercial/of-hunger-tiger/2': [
    'One earphone shows the speaker grille, the other its faceted tiger’s eye stone.',
    '一只耳机露出扬声器网罩，另一只展示虎眼石的切面。',
    '一隻耳機露出揚聲器網罩，另一隻展示虎眼石的切面。',
    '片方のイヤホンはスピーカーの網目を、もう片方はタイガーアイのカット面を見せる。'],
  'commercial/of-hunger-tiger/EN2': [
    'An open silver case with a golden lining holds a pair of tiger’s eye earphones.',
    '打开的银色耳机盒配金色内衬，里面放着一对虎眼石耳机。',
    '打開的銀色耳機盒配金色內襯，裡面放著一對虎眼石耳機。',
    '銀色のケースを開くと、金色の内張りに左右のタイガーアイのイヤホンが収まっている。'],
  'commercial/of-hunger-tiger/EN3': [
    'A model in a cream jacket faces forward, wearing tiger’s eye earphones on both ears.',
    '身穿米白色外套的模特面向镜头，双耳佩戴虎眼石耳机。',
    '身穿米白色外套的模特兒面向鏡頭，雙耳佩戴虎眼石耳機。',
    '生成りのジャケットを着たモデルが、両耳にタイガーアイのイヤホンを着けて正面を向く。'],
  'commercial/of-hunger-tiger/EN': [
    'Short blond hair reveals a golden brown tiger’s eye earphone in profile.',
    '模特侧过脸，金色短发下露出金棕色虎眼石耳机。',
    '模特兒側過臉，金色短髮下露出金棕色虎眼石耳機。',
    'モデルが横を向くと、短い金髪の下に金褐色のタイガーアイのイヤホンが見える。'],

  'commercial/star-ring/01': [
    'A rounded four-point star rises from a polished silver ring with lettering inside the band.',
    '圆润的四角星从银色亮面戒圈上隆起，内壁刻有字母。',
    '圓潤的四角星從銀色亮面戒圈上隆起，內壁刻有字母。',
    '磨かれた銀色のリングに丸みのある四芒星が浮かび、内側には文字が刻まれている。'],
  'commercial/star-ring/02': [
    'A tilted view shows the ridges of the star flowing into the sides of the ring.',
    '倾斜角度下，星形的棱线顺着戒圈两侧延伸。',
    '傾斜角度下，星形的稜線順著戒圈兩側延伸。',
    '斜めから見ると、星の稜線がリングの両側に流れ込んでいる。'],

  'profile-zhuangwei': [
    'Black and white portrait of Zhuangwei Liu in a dark shirt looking to the side.',
    '刘庄威的黑白肖像，身穿深色上衣，目光转向一旁。',
    '劉莊威的黑白肖像，身穿深色上衣，目光轉向一旁。',
    '黒いシャツを着て横に視線を向ける Zhuangwei Liu のモノクロポートレート。'],
  'hero-still': [
    'A dark sculptural ring catches a sliver of light on a curved surface.',
    '深色雕塑感戒指置于弧面，一线微光照亮边缘。',
    '深色雕塑感戒指置於弧面，一線微光照亮邊緣。',
    '曲面に置かれた彫刻的な黒いリングの縁に、一筋の光が差す。'],
  'project-01': [
    'Overlapping dark metal plates form a necklace on a black plinth.',
    '深色金属片层层相叠，在黑色展台上围成一条项链。',
    '深色金屬片層層相疊，在黑色展台上圍成一條項鍊。',
    '黒い台の上で、黒っぽい金属板が重なり合ってネックレスを形作る。'],
  'project-02': [
    'Dark curved bands loop around a model’s shoulders and waist.',
    '深色弧形带环绕模特的肩部和腰间。',
    '深色弧形帶環繞模特兒的肩部和腰間。',
    '暗い色の帯が弧を描いてモデルの肩と腰を囲む。'],
  'project-03': [
    'Dozens of rings hang at different heights over a dark reflective floor.',
    '数十个圆环高低错落，悬在深色反光地面上方。',
    '數十個圓環高低錯落，懸在深色反光地面上方。',
    '光を反射する暗い床の上に、数十の輪がさまざまな高さでつり下がる。'],
}

// A few images appear in more than one crop or resolution.
const aliases = {
  'hero-still.jpg': 'projects/forbidden-fruit/gallery/07',
  'projects/forbidden-fruit/cover': 'projects/forbidden-fruit/gallery/02',
  'projects/forbidden-fruit/detail': 'projects/forbidden-fruit/gallery/06',
  'projects/forbidden-fruit/gesture': 'projects/forbidden-fruit/gallery/07',
  'projects/forbidden-fruit/portrait': 'projects/forbidden-fruit/gallery/09',
  'projects/am-i-lost/body': 'projects/am-i-lost/gallery/11',
  'projects/am-i-lost/catwalk': 'projects/am-i-lost/gallery/16',
  'projects/am-i-lost/cover': 'projects/am-i-lost/gallery/04',
  'projects/am-i-lost/necklace': 'projects/am-i-lost/gallery/10',
  'projects/am-i-lost/runway-01': 'projects/am-i-lost/gallery/12',
  'projects/am-i-lost/runway-02': 'projects/am-i-lost/gallery/13',
  'projects/dantes-game/body': 'projects/dantes-game/gallery/11',
  'projects/dantes-game/cover': 'projects/dantes-game/gallery/02',
  'projects/dantes-game/face': 'projects/dantes-game/gallery/15',
  'projects/dantes-game/performance': 'projects/dantes-game/gallery/07',
  'projects/peeping/back': 'projects/peeping/gallery/07',
  'projects/peeping/cover': 'projects/peeping/gallery/03',
  'projects/peeping/interaction': 'projects/peeping/gallery/05',
  'projects/peeping/object': 'projects/peeping/gallery/01',
}

const columns = { en: 0, zh: 1, 'zh-Hant': 2, ja: 3 }

export function describeImage(src, language) {
  if (typeof src !== 'string' || !src.startsWith('/assets/')) return undefined
  const file = src.slice('/assets/'.length).split(/[?#]/, 1)[0]
  // The Of Hunger filenames include a UUID after the shot identifier.
  const stem = file.replace(/(?:_[0-9a-f-]{36})?\.(?:jpe?g|png|webp)$/i, '')
  const key = aliases[file] ?? aliases[stem] ?? stem
  return photos[key]?.[columns[language] ?? 0]
}
