"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchSkillView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    FloroRanchSkillCardItem_1 = require("./Item/FloroRanchSkillCardItem");
class FloroRanchSkillView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.iIu = 0, this.ewp = 0, this.g2p = !1, this.jlo = void 0, this.gke = e => this.iIu !== e, this.GZt = e => {
            this.iIu = e, this.jlo.SelectGridProxyByKey(e)
        }, this.rIu = () => {
            var e = new FloroRanchSkillCardItem_1.FloroRanchSkillCardItem;
            return e.OnCanExecuteChangeFunc = this.gke, e.OnToggleCallBack = this.GZt, e.CanSelect = this.g2p, e.ActivityDataType = this.ewp, e
        }, this.tWt = () => {
            var e = ModelManager_1.ModelManager.FloroRanchModel.GetSkillStorageKeyByActivityType(this.ewp);
            LocalStorage_1.LocalStorage.SetPlayer(e, this.iIu), ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.ewp).SaveSkillRedDot(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchSkillChange, this.ewp, this.iIu), this.CloseMe()
        }, this.AMo = () => {
            ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.ewp).SaveSkillRedDot(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchSkillRedDotRefresh, this.ewp), this.CloseMe()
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
        this.f2p(), this.GetButton(6)?.RootUIComp.SetUIActive(this.g2p);
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
            t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.ewp).GetFloroRanchParamConfig(),
            i = t.Spine,
            t = t.SpineSkeletonData,
            e = 0 <= e && e < i.length && e < t.length ? e : 0,
            i = i[e],
            t = t[e],
            e = (await this.SetSpineAssetByPath(i, t, this.GetSpine(2)), this.GetSpine(2)?.SetAnimation(0, "idle", !0), this.jlo = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.rIu), ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchSkillDataList()),
            i = (await this.jlo.RefreshByDataAsync(e, !0), ModelManager_1.ModelManager.FloroRanchModel.GetSkillStorageKeyByActivityType(this.ewp)),
            t = LocalStorage_1.LocalStorage.GetPlayer(i, 0);
        t && (this.iIu = t, this.jlo.SelectGridProxyByKey(t)), this.GetItem(8)?.SetUIActive(!this.g2p)
    }
    f2p() {
        var e;
        "boolean" == typeof this.OpenParam ? (this.g2p = this.OpenParam, this.ewp = 0) : (e = this.OpenParam, this.g2p = e?.CanSelect ?? !1, this.ewp = e?.ActivityDataType ?? 0)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return !(e.length <= 0) && "SkillCard" === e[0] && !(e.length < 2) && (e = parseInt(e[1]), e = this.jlo?.GetItemByIndex(e)) ? [e, e] : void 0
    }
}
exports.FloroRanchSkillView = FloroRanchSkillView;
//# sourceMappingURL=FloroRanchSkillView.js.map