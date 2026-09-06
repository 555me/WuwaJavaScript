"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.getActivityEntityComposeMap = void 0;
const DangoAttributeComponent_1 = require("../../Activity/ActivityContent/DangoBrawl/Entity/Component/DangoAttributeComponent");
DangoBrawlActorComponent_1 = require("../../Activity/ActivityContent/DangoBrawl/Entity/Component/DangoBrawlActorComponent");
DangoBrawlDataComponent_1 = require("../../Activity/ActivityContent/DangoBrawl/Entity/Component/DangoBrawlDataComponent");
DangoBrawlMontageComponent_1 = require("../../Activity/ActivityContent/DangoBrawl/Entity/Component/DangoBrawlMontageComponent");
let composeMap = void 0;
const getActivityEntityComposeMap = () => composeMap = composeMap || new Map([[0,
{
    Components: [DangoBrawlDataComponent_1.DangoBrawlDataComponent, DangoAttributeComponent_1.DangoAttributeComponent, DangoBrawlActorComponent_1.DangoBrawlActorComponent, DangoBrawlMontageComponent_1.DangoBrawlMontageComponent]
}]]);
exports.getActivityEntityComposeMap = getActivityEntityComposeMap;
//# sourceMappingURL=ActivityGameplayEntityDefine.js.map
