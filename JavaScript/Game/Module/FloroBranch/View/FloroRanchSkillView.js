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
    FloroRanchDefine_1 = require("../FloroRanchDefine"),
    FloroRanchSkillCardItem_1 = require("./Item/FloroRanchSkillCardItem");
class FloroRanchSkillView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.iIu = 0, this.hDp = 0, this.t3p = !1, this.jlo = void 0, this.gke = e => this
            .iIu !== e, this.GZt = e => {
                this.iIu = e, this.jlo.SelectGridProxyByKey(e)
            }, this.rIu = () => {
                var e = new FloroRanchSkillCardItem_1.FloroRanchSkillCardItem;
                return e.OnCanExecuteChangeFunc = this.gke, e.OnToggleCallBack = this.GZt, e.CanSelect = this
                    .t3p, e.ActivityDataType = this.hDp, e
            }, this.tWt = () => {
                var e = ModelManager_1.ModelManager.FloroRanchModel.GetSkillStorageKeyByActivityType(this.hDp);
                LocalStorage_1.LocalStorage.SetPlayer(e, this.iIu), ModelManager_1.ModelManager.FloroRanchModel
                    .GetActivityData(this.hDp)
                    .SaveSkillRedDot(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .FloroRanchSkillChange, this.hDp, this.iIu), this.CloseMe()
            }, this.AMo = () => {
                ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.hDp)
                    .SaveSkillRedDot(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .FloroRanchSkillRedDotRefresh, this.hDp), this.CloseMe()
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
        this.i3p(), this.GetButton(6)
            ?.RootUIComp.SetUIActive(this.t3p);
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
            t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.hDp),
            i = t.GetFloroRanchParamConfig(),
            s = i.Spine,
            i = i.SpineSkeletonData,
            e = 0 <= e && e < s.length && e < i.length ? e : 0,
            s = s[e],
            i = i[e],
            e = (await this.SetSpineAssetByPath(s, i, this.GetSpine(2)), 1 === t.ActivityDataType),
            s = FloroRanchDefine_1.FLORO_RANCH_OTHER_VIEW_SPINE_SCALE * (e ? FloroRanchDefine_1
                .FLORO_RANCH_WEEKLY_SPINE_SCALE_FACTOR : 1),
            i = (this.GetSpine(2)
                .GetOwner()
                .GetComponentByClass(UE.UIItem.StaticClass())
                .SetRelativeScale3D(new UE.Vector(s, s, s)), this.GetSpine(2)
                ?.SetAnimation(0, "idle", !0), this.jlo = new GenericLayout_1.GenericLayout(this
                    .GetHorizontalLayout(4), this.rIu), ModelManager_1.ModelManager.FloroRanchModel
                .GetFloroRanchSkillDataList()),
            t = (await this.jlo.RefreshByDataAsync(i, !0), ModelManager_1.ModelManager.FloroRanchModel
                .GetSkillStorageKeyByActivityType(this.hDp)),
            e = LocalStorage_1.LocalStorage.GetPlayer(t, 0);
        e && (this.iIu = e, this.jlo.SelectGridProxyByKey(e)), this.GetItem(8)
            ?.SetUIActive(!this.t3p)
    }
    i3p() {
        var e;
        "boolean" == typeof this.OpenParam ? (this.t3p = this.OpenParam, this.hDp = 0) : (e = this.OpenParam,
            this.t3p = e?.CanSelect ?? !1, this.hDp = e?.ActivityDataType ?? 0)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return !(e.length <= 0) && "SkillCard" === e[0] && !(e.length < 2) && (e = parseInt(e[1]), e = this.jlo
            ?.GetItemByIndex(e)) ? [e, e] : void 0
    }
}
exports.FloroRanchSkillView = FloroRanchSkillView;
//# sourceMappingURL=FloroRanchSkillView.js.map
