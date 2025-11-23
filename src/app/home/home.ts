import { Component, ElementRef, QueryList, ViewChild, ViewChildren, AfterViewInit, Renderer2 } from '@angular/core';

interface ProductColor {
  code: string;
  img: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
  colors: ProductColor[];
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements AfterViewInit {

  @ViewChild('sliderWrapper') wrapper!: ElementRef;
  @ViewChildren('menuItem') menuItems!: QueryList<ElementRef>;

  @ViewChild('productImg') currentProductImg!: ElementRef;
  @ViewChild('productTitle') currentProductTitle!: ElementRef;
  @ViewChild('productPrice') currentProductPrice!: ElementRef;

  @ViewChildren('colorItem') currentProductColors!: QueryList<ElementRef>;
  @ViewChildren('sizeItem') currentProductSizes!: QueryList<ElementRef>;

  @ViewChild('paymentBox') payment!: ElementRef;
  @ViewChild('closeBtn') close!: ElementRef;
  @ViewChild('productButton') productButton!: ElementRef;

  products: Product[] = [
    {
      id: 1,
      title: "NIKE",
      price: 4499,
      colors: [
        { code: "black", img: "assets/air.png" },
        { code: "darkblue", img: "assets/air2.png" },
      ],
    },
    {
      id: 2,
      title: "Air Jordan",
      price: 5999,
      colors: [
        { code: "lightgray", img: "assets/jordan.png" },
        { code: "green", img: "assets/jordan2.png" },
      ],
    },
    {
      id: 3,
      title: "PUMA",
      price: 3999,
      colors: [
        { code: "lightgray", img: "assets/blazer.png" },
        { code: "green", img: "assets/blazer2.png" },
      ],
    },
    {
      id: 4,
      title: "SKECHERS",
      price: 3599,
      colors: [
        { code: "black", img: "assets/crater.png" },
        { code: "lightgray", img: "assets/crater2.png" },
      ],
    },
    {
      id: 5,
      title: "ADIDAS",
      price: 2999,
      colors: [
        { code: "gray", img: "assets/hippie.png" },
        { code: "black", img: "assets/hippie2.png" },
      ],
    },
  ];

  chosenProduct: Product = this.products[0];

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    // MENU CLICK EVENT
    this.menuItems.forEach((item, index) => {
      this.renderer.listen(item.nativeElement, 'click', () => {
        
        // Slide movement
        this.renderer.setStyle(
          this.wrapper.nativeElement,
          'transform',
          `translateX(${-100 * index}vw)`
        );

        // Change product
        this.chosenProduct = this.products[index];

        this.currentProductTitle.nativeElement.textContent = this.chosenProduct.title;
        this.currentProductPrice.nativeElement.textContent = "Rs. " + this.chosenProduct.price;
        this.currentProductImg.nativeElement.src = this.chosenProduct.colors[0].img;

        // Update colors
        this.currentProductColors.forEach((colorEl, i) => {
          this.renderer.setStyle(
            colorEl.nativeElement,
            'backgroundColor',
            this.chosenProduct.colors[i].code
          );
        });
      });
    });

    // COLOR CHANGE
    this.currentProductColors.forEach((colorEl, index) => {
      this.renderer.listen(colorEl.nativeElement, 'click', () => {
        this.currentProductImg.nativeElement.src = this.chosenProduct.colors[index].img;
      });
    });

    // SIZE SELECT
    this.currentProductSizes.forEach((sizeEl) => {
      this.renderer.listen(sizeEl.nativeElement, 'click', () => {

        this.currentProductSizes.forEach((s) => {
          this.renderer.setStyle(s.nativeElement, 'backgroundColor', 'white');
          this.renderer.setStyle(s.nativeElement, 'color', 'black');
        });

        this.renderer.setStyle(sizeEl.nativeElement, 'backgroundColor', 'black');
        this.renderer.setStyle(sizeEl.nativeElement, 'color', 'white');
      });
    });

    // OPEN PAYMENT BOX
    this.renderer.listen(this.productButton.nativeElement, 'click', () => {
      this.renderer.setStyle(this.payment.nativeElement, 'display', 'flex');
    });

    // CLOSE PAYMENT BOX
    this.renderer.listen(this.close.nativeElement, 'click', () => {
      this.renderer.setStyle(this.payment.nativeElement, 'display', 'none');
    });
  }
}
