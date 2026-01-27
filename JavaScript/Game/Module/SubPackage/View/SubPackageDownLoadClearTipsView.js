"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubPackageDownLoadClearTipsView = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class SubPackageDownLoadClearTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.uHe = () => {
            this.CloseMe()
        }, this.L3e = () => {
            ControllerHolder_1.ControllerHolder.SubPackageController.DeleteUnneededResource(!0), this.CloseMe()
        }, this.kqe = e => {
            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadClearOnLogin, 1 === e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [0, UE.UIText],
            [6, UE.UIExtendToggle],
            [7, UE.UIText],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.uHe],
            [5, this.L3e],
            [6, this.kqe]
        ]
    }
    OnStart() {
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadClearOnLogin),
            e = (this.GetExtendToggle(6).SetToggleState(e ? 1 : 0), ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageCanClearSpace());
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "SubPackageDownLoad_Clear_Des", ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e).toString()), 0 < e ? (this.GetItem(3).SetUIActive(!0), this.GetText(8).SetUIActive(!1)) : (this.GetItem(3).SetUIActive(!1), this.GetText(8).SetUIActive(!0))
    }
}
exports.SubPackageDownLoadClearTipsView = SubPackageDownLoadClearTipsView;
//# sourceMappingURL=SubPackageDownLoadClearTipsView.js.map