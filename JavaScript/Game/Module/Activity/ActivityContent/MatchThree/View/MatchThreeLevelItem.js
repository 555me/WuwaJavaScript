"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeLevelItemTemplateData = exports.MatchThreeLevelItem = void 0;
const UE = require("ue");
TickSystem_1 = require("../../../../../../Core/Tick/TickSystem");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
TsUiNavigationBehaviorListener_1 = require("../../../../UiNavigation/New/TsUiNavigationBehaviorListener");
SyncGridProxyAbstract_1 = require("../../../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
ActivityMatchThreeConfig_1 = require("../Activity/ActivityMatchThreeConfig");
MatchThreeDefine_1 = require("../MatchThreeDefine");
class MatchThreeLevelItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.vxc = void 0;
        this.P_M = 0;
        this.sKe = TickSystem_1.TickSystem.InvalidId;
        this.$pt = void 0;
        this.H9M = void 0;
        this.OnSelected = void 0;
        this.D_M = e =>
        {
            var t;
            i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
            this.vxc && i && ((t = i.GetChapterState(this.vxc)) !== this.P_M ? (this.P_M = t; this._Oe(i); this.WLM(i)) : 1 === t && (t = this.GetText(7)) && this.A_M(i, t))
        };
        this.Qbg = () =>
        {
            var e, t;
            i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
            this.vxc && i && (ModelManager_1.ModelManager.GameModeModel.IsMulti ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan") : 1 === (e = i.GetChapterLockReason(this.vxc)) ? (t = i.GetUnlockDesc(this.vxc.PrimaryLevelId)) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(t) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(MatchThreeDefine_1.LOCK_TIME_TEXT_ID) : 2 === e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(MatchThreeDefine_1.LOCK_PRE_TEXT_ID) : (i.MarkChapterClicked(this.vxc.Chapter); this.OnSelected?.(this.vxc), ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenLevelDetail(this.vxc)))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIArtText], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Qbg]]
    }
    OnStart()
    {
        this.sKe = TickSystem_1.TickSystem.Add(this.D_M, "MatchThreeLevelItem", 0, !0, 0, !0)?.Id ?? TickSystem_1.TickSystem.InvalidId;
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.sKe);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(9));
        var e = UE.LGUIBPLibrary.GetComponentsInChildren(this.RootActor, TsUiNavigationBehaviorListener_1.TsUiNavigationBehaviorListener.StaticClass(), !0);
        e && 0 < e.Num() && (e = e.Get(e.Num() - 1); this.H9M = e?.RootUIComp)
    }
    OnBeforeDestroy()
    {
        var e = this.GetButton(0);
        e.FocusListenerDelegate.Unbind(), e.UnFocusListenerDelegate.Unbind();
        this.$pt?.Clear();
        this.$pt = void 0;
        this.H9M = void 0;
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Remove(this.sKe);
        this.sKe = TickSystem_1.TickSystem.InvalidId
    }
    Refresh(e)
    {
        this.vxc = e;
        this.PKt()
    }
    GetNavigationItem()
    {
        return this.H9M
    }
    IsStartAnimationPlaying()
    {
        return this.$pt?.CheckSeqActorIsSeqPlaying("Start") ?? !1
    }
    PKt()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        this.vxc && e && (this.P_M = e.GetChapterState(this.vxc); this.GetItem(1)?.SetUIActive(!this.vxc.IsEndless && this.vxc.Chapter % 2 == 0); this.GetArtText(2)?.SetText(this.vxc.Chapter.toString()); this.L6m(); this._Oe(e); this.WLM(e))
    }
    WLM(e)
    {
        this.vxc && this.GetItem(10)?.SetUIActive(e.CheckChapterRedPointShow(this.vxc))
    }
    L6m()
    {
        for (const e of [3, 4, 5]) this.x_M(this.GetText(e))
    }
    x_M(e)
    {
        e && this.vxc && LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetLevelTitleTextId(this.vxc.NormalLevelId))
    }
    _Oe(e)
    {
        var t, i, r;
        this.vxc && (t = 1 === this.P_M || 2 === this.P_M; i = 4 === this.P_M; this.GetItem(6)?.SetUIActive(t); this.GetItem(8)?.SetUIActive(i); this.GetItem(9)?.SetColor(UE.Color.FromHex(t ? "909090" : i ? "C0D8C5" : "FFFFFF")), (r = this.GetText(7))?.SetUIActive(!0), r) && (t ? this.A_M(e, r) : this.vxc.IsEndless ? this.k_M(e, r) : i ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(r, MatchThreeDefine_1.CHAPTER_DONE_TEXT_ID) : this.G_M(e, r))
    }
    A_M(e, t)
    {
        this.vxc && (1 === this.P_M ? (e = e.GetUnlockDesc(this.vxc.PrimaryLevelId)) ? t.SetText(e) : LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, MatchThreeDefine_1.LOCK_TIME_TEXT_ID) : LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, MatchThreeDefine_1.LOCK_PRE_TEXT_ID))
    }
    G_M(e, t)
    {
        var i;
        this.vxc && ([e, i] = e.GetChapterProgress(this.vxc), LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, MatchThreeDefine_1.CHAPTER_PROGRESS_TEXT_ID, e.toString(), i.toString()))
    }
    k_M(e, t)
    {
        this.vxc && (e = e.GetEndlessBestScore(this.vxc), LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, 0 < e ? MatchThreeDefine_1.ENDLESS_SCORE_TEXT_ID : MatchThreeDefine_1.ENDLESS_NO_SCORE_TEXT_ID, e.toString()))
    }
}(exports.MatchThreeLevelItem = MatchThreeLevelItem).TemplateNormal = 0;
MatchThreeLevelItem.TemplateEndless = 1;
class MatchThreeLevelItemTemplateData
{
    constructor()
    {
        this.Data = void 0;
        this.OnSelected = void 0
    }
    GetTemplateIndex()
    {
        return this.Data.IsEndless ? MatchThreeLevelItem.TemplateEndless : MatchThreeLevelItem.TemplateNormal
    }
    CreateProxy()
    {
        var e = new MatchThreeLevelItem;
        return e.OnSelected = this.OnSelected, e
    }
}
exports.MatchThreeLevelItemTemplateData = MatchThreeLevelItemTemplateData;
//# sourceMappingURL=MatchThreeLevelItem.js.map
