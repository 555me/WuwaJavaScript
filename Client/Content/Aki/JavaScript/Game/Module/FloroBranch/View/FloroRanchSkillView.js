"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchSkillView = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    FloroRanchSkillCardItem_1 = require("./Item/FloroRanchSkillCardItem");
class FloroRanchSkillView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.iIu = 0, this.jlo = void 0, this.gke = e => this.iIu !== e, this.GZt = e => {
            this.iIu = e, this.jlo.SelectGridProxyByKey(e)
        }, this.rIu = () => {
            var e = new FloroRanchSkillCardItem_1.FloroRanchSkillCardItem;
            return e.OnCanExecuteChangeFunc = this.gke, e.OnToggleCallBack = this.GZt, e.CanSelect = this.OpenParam, e
        }, this.tWt = () => {
            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillId, this.iIu), ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().SaveSkillRedDot();
            var e = UiManager_1.UiManager.GetViewByName("FloroRanchDungeonSelectView");
            e?.IsShowOrShowing && e.RefreshSkillItem(this.iIu), this.CloseMe()
        }, this.AMo = () => {
            ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().SaveSkillRedDot();
            var e = UiManager_1.UiManager.GetViewByName("FloroRanchDungeonSelectView");
            e?.IsShowOrShowing && e.RefreshSkillItemRedDot(), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.SpineSkeletonAnimationComponent],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.tWt],
            [7, this.AMo]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetButton(6)?.RootUIComp.SetUIActive(this.OpenParam), this.GetSpine(2)?.SetAnimation(0, "idle", !0), this.jlo = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.rIu);
        var e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().GetFloroRanchSkillDataList(),
            e = (await this.jlo.RefreshByDataAsync(e, !0), LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillId)),
            e = (e && (this.iIu = e, this.jlo.SelectGridProxyByKey(e)), this.OpenParam);
        this.GetItem(8)?.SetUIActive(!e)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return !(e.length <= 0) && "SkillCard" === e[0] && !(e.length < 2) && (e = parseInt(e[1]), e = this.jlo?.GetItemByIndex(e)) ? [e, e] : void 0
    }
}
exports.FloroRanchSkillView = FloroRanchSkillView;
//# sourceMappingURL=FloroRanchSkillView.js.map