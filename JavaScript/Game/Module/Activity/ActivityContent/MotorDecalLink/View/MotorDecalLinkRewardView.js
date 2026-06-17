"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorDecalLinkRewardView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivitySmallItemGrid_1 = require("../../UniversalComponents/ActivitySmallItemGrid"),
    MotorDecalLinkUtil_1 = require("../MotorDecalLinkUtil");
class MotorDecalLinkRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.mwn = void 0, this.yil = void 0, this.pzC = [], this.iDm =
            void 0, this.LOe = 0, this.vzC = 0, this.yzC = [], this.SzC = void 0, this.MzC = 0, this.Elp =
            void 0, this.XDp = void 0, this.Ilp = void 0, this.nJa = (t, i) => {
                ("Sle" === t && "On" === i || "Change" === t && "On" === i) && (t = this.yil
                    ?.GetCurrentIpViewModel()) && this.RzC(t)
            }, this.EzC = t => {
                t === this.LOe && this.yil && this.Refresh(this.yil, !0)
            }, this.sDm = () => new MotorDecalLinkQuestItem, this.H$m = () => {
                return new MotorDecalLinkRewardViewDotItem
            }, this.I5t = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIExtendToggle],
            [7, UE.UITexture],
            [8, UE.UIExtendToggle],
            [9, UE.UITexture],
            [10, UE.UIHorizontalLayout],
            [11, UE.UIItem],
            [12, UE.UITexture],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, () => {
                this.IzC(-1)
            }],
            [2, () => {
                this.IzC(1)
            }],
            [6, () => {
                this.TzC(0)
            }],
            [8, () => {
                this.TzC(1)
            }]
        ]
    }
    async OnBeforeStartAsync() {
        this.yil = this.OpenParam, this.LOe = this.yil?.ActivityId ?? 0, this.lqe = new PopupCaptionItem_1
            .PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.lqe.SetCloseCallBack(this.I5t), this.lqe.SetHelpBtnActive(!0), this.lqe
            .SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.yil?.HelpId ?? 0)
            });
        var t = this.yil?.CaptionTitle ?? "",
            t = (this.lqe.SetTitleByTextIdAndArgNew(t), this.GetHorizontalLayout(10)),
            t = (t && (this.mwn = new GenericLayout_1.GenericLayout(t, this.H$m)), this
                .GetScrollViewWithScrollbar(3));
        t && (this.iDm = new GenericScrollViewNew_1.GenericScrollViewNew(t, this.sDm)), this.Elp =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(13)), this.XDp =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Ilp = this
            .GetScrollViewWithScrollbar(3)
            .Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass()), this.RootActor
            ?.OnSequencePlayEvent.Bind(this.nJa), this.yzC = [this.GetExtendToggle(6), this.GetExtendToggle(8)],
            this.yil && (this.Refresh(this.yil, !0), t = this.yil?.GetCurrentIpViewModel()) && this.RzC(t)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityViewRefreshCurrent, this.EzC),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.EzC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityViewRefreshCurrent, this.EzC),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.EzC)
    }
    TzC(i) {
        this.MzC = i, this.SzC?.(i);
        for (let t = 0; t < this.yzC.length; t++) t !== i && this.yzC[t]?.SetToggleState(0, !1);
        this.XDp?.PlayLevelSequenceByName("Sle")
    }
    Refresh(t, i) {
        this.LzC(t);
        var e, s, t = t.GetCurrentIpViewModel();
        t && (s = this.GetTexture(5), e = t.GetNameLogoPath(), this.SetTextureByPath(e, s), MotorDecalLinkUtil_1
            .MotorDecalLinkUtil.Debug("Reward Logo", ["nameLogoPath", e]), this.bzC(t, i), s = t
            ?.QuestViewModelList ?? [], this.iDm?.RefreshByData(s, () => {
                this.Ilp?.Play()
            }))
    }
    bzC(t, i) {
        var e, s, r, h;
        t.IpId === this.vzC || (this.vzC = t.IpId, e = 1 <= (t = t.DecalTexturePaths ?? [])
            .length, s = 2 <= t.length, r = t[0] ?? "", h = 2 <= t.length ? t[1] ?? "" : "", this.yzC[0]
            ?.RootUIComp?.SetUIActive(e), e && r ? (this.GetTexture(7)
                ?.SetUIActive(!0), this.SetTextureByPath(r, this.GetTexture(7))) : this.GetTexture(7)
            ?.SetUIActive(!1), this.yzC[1]?.RootUIComp?.SetUIActive(s), s ? (this.GetTexture(9)
                ?.SetUIActive(!0), this.SetTextureByPath(h, this.GetTexture(9))) : this.GetTexture(9)
            ?.SetUIActive(!1), 1 <= t.length && (this.yzC[0]?.SetToggleState(1, !1), this.yzC[1]
                ?.SetToggleState(0, !1), this.MzC = 0), i) || (this.Elp?.PlayLevelSequenceByName("Sle"),
            this.XDp?.PlayLevelSequenceByName("Change"))
    }
    RzC(t) {
        var t = t.DecalPreviewPaths[this.MzC] ?? "",
            i = this.GetTexture(12);
        MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("Reward 贴纸预览", ["path", t]), t && i && this
            .SetTextureByPath(t, i)
    }
    LzC(i) {
        if (this.mwn) {
            var e = i.IpList.length;
            this.pzC.length !== e && (this.pzC.length = e, this.pzC.fill(!1));
            for (let t = 0; t < e; t++) this.pzC[t] = t === i.CurrentIpIndex;
            this.mwn.RefreshByData(this.pzC)
        }
    }
    IzC(t) {
        this.yil && (this.yil.MoveSelectIpIndex(t), this.Refresh(this.yil, !1))
    }
}
exports.MotorDecalLinkRewardView = MotorDecalLinkRewardView;
class MotorDecalLinkQuestItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.bOe = void 0, this.wzC = void 0, this.PzC = () => new ActivitySmallItemGrid_1
            .ActivitySmallItemGrid, this.FVc = () => {
                MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("OnClickReceive");
                var t = this.wzC;
                if (t) {
                    const i = this.GetButton(1);
                    i.SetSelfInteractive(!1), ActivityControllerHolder_1.ActivityControllerHolder
                        .MotorDecalLinkController?.ReceiveRewardByIpRequest(t.ActivityId, t.IpId)
                        .then(() => {
                            i.SetSelfInteractive(!0)
                        })
                }
            }, this.Y8d = () => {
                var t = this.wzC;
                t && t.AccessId && (SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.AccessId), t =
                        ConfigManager_1.ConfigManager.SkipInterfaceConfig.GetAccessPathConfig(t.AccessId)) &&
                    17 === t.SkipName && UiManager_1.UiManager.CloseHistoryRingView("CommonActivityView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIButtonComponent],
            [0, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.FVc],
            [0, this.Y8d]
        ]
    }
    OnStart() {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6), this
            .PzC), this.GetItem(4)
            .SetUIActive(!1)
    }
    Refresh(t, i, e) {
        this.wzC = t, this.r7d(), this.dDm(t);
        t = this.AzC(t);
        this.Svt(t)
    }
    r7d() {
        var t, i = this.wzC;
        i && (t = 2 === i.Status, i = this.UzC(i.RewardInfo, t), this.bOe?.RefreshByData(i))
    }
    UzC(t, e) {
        const s = [];
        return t.forEach((t, i) => {
            i = [{
                ItemId: i,
                IncId: 0
            }, t];
            s.push({
                Item: i,
                HasClaimed: e
            })
        }), s
    }
    dDm(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.TaskName), 2 === t.Status ? LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(7), "MotorLinkage_Quest_Completed") : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(7), "MotorLinkage_Quest_Progress", t.Current, t.Target)
    }
    Svt(t) {
        this.GetItem(2)
            ?.SetUIActive(3 === t), this.GetButton(1)
            ?.RootUIComp.SetUIActive(2 === t), this.GetButton(0)
            ?.RootUIComp.SetUIActive(0 === t)
    }
    AzC(t) {
        return 0 === t.Status ? 2 : 2 === t.Status ? 3 : 0 !== t.AccessId ? 0 : 1
    }
}
class MotorDecalLinkRewardViewDotItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    Refresh(t, i, e) {
        this.GetItem(0)
            .SetUIActive(t)
    }
}
//# sourceMappingURL=MotorDecalLinkRewardView.js.map
