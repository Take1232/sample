// key//★画像にエフェクトをかける(フィルターをかける)
//↳ 元の画像のcopyをとって..→ そのコピーにフィルターをかける
//(ダウンロードした画像を直接編集するわけではない．2段階である)
//[知識]
////⋄①.get()で，全ピクセルを取り出す．
////⋄②.filter(name,[parameter])でフィルターをかける
////↳ filterの種類
///// ⋄INVERT(色の反転),THRESHOLD(色の2極化),BLUR(平滑化),DILATE(膨張),ERODE(収縮),POSTERIZE(階調変換) 



//Filter.Image
let img;
let copy;

function preload() {
    img = loadImage("コキア.jpg");
　　}

function setup() {
  createCanvas(700,600);
 　copy = img.get();
}

function draw() {
  image(copy,0,0,width,height);
}

function keyTyped(){//mouse.pressedのキーボードver
　copy = img.get();
  if(key ==='i'){copy.filter(INVERT);}
  else if (key ==="t"){copy.filter(THRESHOLD,0.5);}
  else if (key ==="g"){copy.filter(GRAY);}
  else if (key ==="b"){copy.filter(BLUR,3);}
  else if (key ==="d"){copy.filter(DILATE);}
  else if (key ==="e"){copy.filter(ERODE);}
  else if (key ==="q"){copy.filter(POSTERIZE,3);}
 
  }
