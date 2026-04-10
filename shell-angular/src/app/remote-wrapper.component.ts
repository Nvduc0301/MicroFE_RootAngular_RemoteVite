import { loadRemoteModule } from '@angular-architects/module-federation';
import { Component, ElementRef, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-remote-wrapper',
  template: `<div #container></div>`, // Nơi React App sẽ hiển thị
})
export class RemoteWrapperComponent implements OnInit, OnDestroy {
  @ViewChild('container', { static: true }) container!: ElementRef;
  private remoteInstance: any;

  constructor(private route: ActivatedRoute) {}

  async ngOnInit() {
  const { remoteName, exposedModule, props } = this.route.snapshot.data;
  
  try {
    // Tải module từ remote
    const m = await loadRemoteModule({
      remoteName: remoteName, 
      exposedModule: exposedModule
    });

    // Ép kiểu và gọi hàm mount
    if (m && m.mount) {
      // container chính là cái <div #container></div> trong template
      m.mount(this.container.nativeElement, props);
    } else {
      console.error("Không tìm thấy hàm mount trong remote module!");
    }
  } catch (err) {
    console.error("Lỗi khi kết nối Remote:", err);
  }
}

  ngOnDestroy() {
    // 3. Cleanup để tránh memory leak
    if (this.remoteInstance && typeof this.remoteInstance.unmount === 'function') {
      this.remoteInstance.unmount();
    }
  }
}