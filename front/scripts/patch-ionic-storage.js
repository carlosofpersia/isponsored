const fs = require('fs');
const path = require('path');

const esmIndexPath = path.resolve(__dirname, '../node_modules/@ionic/storage/dist/esm/index.js');
const esmDtsPath = path.resolve(__dirname, '../node_modules/@ionic/storage/dist/esm/index.d.ts');

// Inline IonicStorageModule — does NOT import from @ionic/storage-angular.
// Importing from @ionic/storage-angular would create a circular dependency:
//   @ionic/storage → @ionic/storage-angular → @ionic/storage (Storage class)
// That cycle causes:  "Super expression must either be null or a function"
// because class NoopStorage extends Storage fails when Storage is still undefined.
const jsExport = `
import * as ɵngcc0 from '@angular/core';

const StorageConfigToken = new ɵngcc0.InjectionToken('STORAGE_CONFIG_TOKEN');

function provideStorage(storageConfig) {
  return new Storage(storageConfig);
}

let IonicStorageModule_1;
let IonicStorageModule = IonicStorageModule_1 = class IonicStorageModule {
  static forRoot(storageConfig = null) {
    return {
      ngModule: IonicStorageModule_1,
      providers: [
        { provide: StorageConfigToken, useValue: storageConfig },
        { provide: Storage, useFactory: provideStorage, deps: [StorageConfigToken] }
      ]
    };
  }
};
IonicStorageModule.ɵfac = function IonicStorageModule_Factory(t) { return new (t || IonicStorageModule)(); };
IonicStorageModule.ɵmod = ɵngcc0.ɵɵdefineNgModule({ type: IonicStorageModule });
IonicStorageModule.ɵinj = ɵngcc0.ɵɵdefineInjector({});
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && ɵngcc0.ɵsetClassMetadata(IonicStorageModule, [{ type: ɵngcc0.NgModule }], null, null); })();

export { IonicStorageModule, StorageConfigToken };
`;

const dtsExport = `
import { ModuleWithProviders } from '@angular/core';
import * as ɵngcc0 from '@angular/core';
export declare class IonicStorageModule {
  static forRoot(storageConfig?: any): ModuleWithProviders<IonicStorageModule>;
  static ɵfac: ɵngcc0.ɵɵFactoryDeclaration<IonicStorageModule, never>;
  static ɵmod: ɵngcc0.ɵɵNgModuleDeclaration<IonicStorageModule, never, never, never>;
  static ɵinj: ɵngcc0.ɵɵInjectorDeclaration<IonicStorageModule>;
}
export declare const StorageConfigToken: import('@angular/core').InjectionToken<any>;
`;

function patchFile(filePath, content) {
  if (!fs.existsSync(filePath)) {
    console.warn('patch-ionic-storage: file not found:', filePath);
    return;
  }
  let current = fs.readFileSync(filePath, 'utf8');
  if (filePath.endsWith('.d.ts')) {
    if (current.includes('static ɵmod:')) {
      console.log('patch-ionic-storage: already patched', filePath);
      return;
    }
    const previous = current.indexOf("\nimport { ModuleWithProviders } from '@angular/core';");
    if (previous !== -1) {
      current = current.slice(0, previous);
    }
  } else if (current.includes('IonicStorageModule')) {
    console.log('patch-ionic-storage: already patched', filePath);
    return;
  }
  fs.writeFileSync(filePath, current + content, 'utf8');
  console.log('patch-ionic-storage: patched', filePath);
}

patchFile(esmIndexPath, jsExport);
patchFile(esmDtsPath, dtsExport);
