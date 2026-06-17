"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.totalTopUpPreviewSubViewConstructorMap = void 0;
const TotalTopUpPreviewPersonalizedSubView_1 = require("./View/PreviewSubView/TotalTopUpPreviewPersonalizedSubView"),
    TotalTopUpPreviewRoleSubView_1 = require("./View/PreviewSubView/TotalTopUpPreviewRoleSubView"),
    TotalTopUpPreviewWeaponSubView_1 = require("./View/PreviewSubView/TotalTopUpPreviewWeaponSubView");
exports.totalTopUpPreviewSubViewConstructorMap = new Map([
    [1, TotalTopUpPreviewRoleSubView_1.TotalTopUpPreviewRoleSubView],
    [2, TotalTopUpPreviewWeaponSubView_1.TotalTopUpPreviewWeaponSubView],
    [3, TotalTopUpPreviewPersonalizedSubView_1.TotalTopUpPreviewPersonalizedSubView]
]);
//# sourceMappingURL=TotalTopUpViewDefine.js.map
