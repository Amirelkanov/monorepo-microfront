declare module '*.module.scss' {
    interface IClassNames {
        [className: string]: string
    }
    const classNames: IClassNames;
    export = classNames;
}

declare module '*.jpg';
declare module '*.jpeg';
declare module '*.png';
declare module '*.svg' {
    import React from "react";
    const SVG: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    export default SVG;
}

declare const __PLATFORM__: 'desktop' | 'mobile';

declare module "admin/Router" {
    const routes: any[];
    export default routes;
}

declare module "shop/Router" {
    const routes: any[];
    export default routes;
}