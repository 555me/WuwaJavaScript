"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotFixSubPackageDownLoadVersionTipsView = void 0;
const UE = require("ue"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LaunchComponentsAction_1 = require("../LaunchComponentsAction"),
    HotFixDownSubPackageDownLoadMobileClearPopView_1 = require("./HotFixDownSubPackageDownLoadMobileClearPopView"),
    HotFixManager_1 = require("./HotFixManager"),
    BG_ITEM_OFFSETX = 45,
    BG_ITEM_OFFSETZ = 20;
class HotFixSubPackageDownLoadVersionTipsView extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.FKm = new UE.VectorDouble
    }
    OnStart() {
        this.GetButton(0)
            .OnClickCallBack.Bind(() => {
                LauncherLog_1.LauncherLog.Info("HotFixSubPackageDownLoadVersionTipsView MaskBtn"), this
                    .SetActive(!1)
            })
    }
    RefreshItemByClearType(e, o) {
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(2),
                "HotFixSubPackageClearTipsTitle_TipsTitle_" + HotFixDownSubPackageDownLoadMobileClearPopView_1
                .hotFixClearTypeToTipsNumber[e]), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(3),
                "HotFixSubPackageClearTipsTitle_TipsDes_" + HotFixDownSubPackageDownLoadMobileClearPopView_1
                .hotFixClearTypeToTipsNumber[e]), this.FKm.X = o.X + BG_ITEM_OFFSETX, this.FKm.Z = o.Z +
            BG_ITEM_OFFSETZ, this.GetItem(1)
            .D_K2_SetWorldLocation(this.FKm, !1, void 0, !1)
    }
}
exports.HotFixSubPackageDownLoadVersionTipsView = HotFixSubPackageDownLoadVersionTipsView;
//# sourceMappingURL=HotFixSubPackageDownLoadVersionTipsView.js.map
