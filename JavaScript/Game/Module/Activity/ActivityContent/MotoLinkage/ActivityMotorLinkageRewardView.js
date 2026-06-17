"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityMotorLinkageRewardView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    MotorLinkageBackgroundItem_1 = require("./Component/MotorLinkageBackgroundItem");
class ActivityMotorLinkageRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.iDm = void 0, this.rDm = -1, this.X3f = new Map, this.nJa =
            (t, e) => {
                "Switch" === t && "Switch" === e && (t = this.X3f.get(this.rDm)) && t.RefreshTexture()
            }, this.PWa = t => {
                t === ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController
                    ?.ActivityId && this.oDm(this.rDm, !0)
            }, this.qLn = () => {
                this.oDm(this.Y3f())
            }, this.GLn = () => {
                this.oDm(this.z3f())
            }, this.sDm = () => new MotorQuestItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.GLn],
            [5, this.qLn]
        ]
    }
    async OnBeforeStartAsync() {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, await this.Qyi.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.iDm = new GenericScrollViewNew_1.GenericScrollViewNew(this
            .GetScrollViewWithScrollbar(2), this.sDm);
        const r = [];
        this.nDm()
            .forEach(t => {
                var e = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfig(t),
                    i = new MotorLinkageBackgroundItem_1.MotorLinkageBackgroundItem;
                i.SetIpId(t), this.X3f.set(t, i), r.push(i.CreateByResourceIdAsync(e.BackgroundPath, this
                    .GetItem(6)))
            }), await Promise.all(r)
    }
    OnStart() {
        this.Qyi?.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.X3f.forEach(t => {
            t = t.GetRootActor();
            t && t.OnSequencePlayEvent.Bind(this.nJa)
        })
    }
    OnBeforeShow() {
        let t = this.rDm; - 1 === t && (t = this.OpenParam ?? this.J3f(0)), this.oDm(t)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    oDm(t, e = !1) {
        this.zW1(t, e), this.rDm = t, this.hDm(t), this.lDm(t, !e), this.Z3f(), this.mGe()
    }
    mGe() {
        var t = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfig(this.rDm);
        this.Qyi?.SetTitleLocalText(t.IpName)
    }
    Z3f() {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController.ActivityData,
            e = this.Y3f(),
            e = t.IpHasAnyRewardCanReceive(e),
            e = (this.GetItem(8)
                ?.SetUIActive(e), this.z3f()),
            t = t.IpHasAnyRewardCanReceive(e);
        this.GetItem(7)
            ?.SetUIActive(t)
    }
    zW1(t, e = !1) {
        var i = this.X3f.get(this.rDm);
        t === this.rDm ? i?.Refresh(e) : (i && i.Hide(), this.X3f.get(t)
            ?.Show())
    }
    hDm(t) {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController.ActivityData,
            i = e.GetIpCurrentProgress(t),
            e = e.GetIpTotalProgress(t);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "MotorLinkage_IP_Progress", i, e)
    }
    lDm(t, e = !0) {
        t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController.ActivityData
            .GetSortedQuestList(t);
        this.iDm?.RefreshByData(t, () => {}, e)
    }
    Y3f() {
        var t = this.e4f(this.rDm),
            e = this.nDm()
            .length;
        let i = t - 1;
        return i < 0 && (i += e), this.J3f(i)
    }
    z3f() {
        var t = this.e4f(this.rDm),
            e = this.nDm()
            .length;
        let i = t + 1;
        return i >= e && (i -= e), this.J3f(i)
    }
    e4f(e) {
        return this.nDm()
            .findIndex(t => t === e)
    }
    J3f(t) {
        return this.nDm()[t]
    }
    nDm() {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController.ActivityData
            .GetSortedIpList()
    }
}
exports.ActivityMotorLinkageRewardView = ActivityMotorLinkageRewardView;
class MotorQuestItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.FRe = -1, this.JPt = void 0, this.FVc = () => {
            const t = this.GetButton(1);
            t.SetSelfInteractive(!1);
            var e = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetQuestConfig(this.FRe)
                .Ip;
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController
                .ReceiveAllRewardRequest(e)
                .finally(() => {
                    t.SetSelfInteractive(!0)
                })
        }, this.Y8d = () => {
            var t = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetQuestConfig(this.FRe);
            SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.AccessId)
        }, this.uDm = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
    }
    get CNe() {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController.ActivityData
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.FVc],
            [0, this.Y8d]
        ]
    }
    OnStart() {
        this.JPt = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6), this.uDm)
    }
    Refresh(t, e, i) {
        var r = this.FRe === t,
            r = (this.FRe = t, r || this.r7d(t), this.cDm(t));
        this.dDm(t), this.Svt(r), this.GetItem(7)
            ?.SetUIActive(this.CNe.IsQuestCanReceive(t))
    }
    r7d(t) {
        t = this.mDm(t);
        this.JPt?.RefreshByData(t)
    }
    mDm(t) {
        t = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetQuestConfig(t);
        const i = [];
        return t.RewardInfo.forEach((t, e) => i.push([{
            ItemId: e,
            IncId: 0
        }, t])), i
    }
    dDm(t) {
        var e = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetQuestConfig(t);
        this.GetText(4)
            ?.ShowTextNew(e.TaskName), this.CNe.IsQuestRewardReceived(t) ? this.GetText(5)
            ?.ShowTextNew("MotorLinkage_Quest_Completed") : (e = this.CNe.GetQuestCurrentProgress(t), t = this
                .CNe.GetQuestTargetProgress(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                    "MotorLinkage_Quest_Progress", e, t))
    }
    Svt(t) {
        this.GetItem(2)
            ?.SetUIActive(1 === t), this.GetItem(3)
            ?.SetUIActive(3 === t), this.GetButton(1)
            ?.RootUIComp.SetUIActive(2 === t), this.GetButton(0)
            ?.RootUIComp.SetUIActive(0 === t)
    }
    cDm(t) {
        return this.CNe.IsQuestCanReceive(t) ? 2 : this.CNe.IsQuestRewardReceived(t) ? 3 : 0 !== ConfigManager_1
            .ConfigManager.ActivityMotorLinkageConfig.GetQuestConfig(t)
            .AccessId ? 0 : 1
    }
}
//# sourceMappingURL=ActivityMotorLinkageRewardView.js.map
