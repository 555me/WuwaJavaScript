"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EncirclePlayView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    EncircleHexType_1 = require("../../../../../../Core/Define/Config/SubType/EncircleHexType"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityEncircleController_1 = require("../ActivityEncircleController"),
    EncirclePlayLevelController_1 = require("../EncirclePlayLevelController"),
    EncircleUtils_1 = require("../EncircleUtils"),
    EncirclePlayMapItemView_1 = require("./EncirclePlayMapItemView"),
    MONSTER1_ITEM_ID = 2,
    MONSTER2_ITEM_ID = 3,
    HELP_ID = 504;
class EncirclePlayView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.pDe = void 0, this.xbg = new Map, this.Bbg = void 0, this.kbg = void 0, this.R9g = void 0, this.r9g = void 0, this.b9g = void 0, this.n9g = void 0, this.l8f = void 0, this.Do1 = void 0, this.Dai = 0, this.txg = 0, this.H9g = !1, this.Gbg = e => {
            this.l8f?.StopCurrentSequence(!1, !0), this.l8f.PlayLevelSequenceByName("Refresh"), this.pYc(e)
        }, this.Vbg = () => {
            var e;
            this.H9g || ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(448)).FunctionMap.set(1, () => {}), e.FunctionMap.set(2, () => {
                EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ResetEncircle()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
        }, this.Vgt = () => {
            var e;
            this.H9g || ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(438)).FunctionMap.set(1, () => {}), e.FunctionMap.set(2, () => {
                EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().CloseEncircle()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
        }, this.pcr = () => {
            this.H9g || ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
        }, this.g3e = e => {
            e.has(ActivityEncircleController_1.ActivityEncircleController.ActivityId) && ControllerHolder_1.ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.SpineSkeletonAnimationComponent]
        ], this.BtnBindInfo = [
            [4, this.Vbg]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EncircleReset, this.Gbg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EncircleReset, this.Gbg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(3)), this.lqe.SetCloseCallBack(this.Vgt), this.lqe.SetHelpCallBack(this.pcr), this.pDe = this.OpenParam, this.x3t(), this.VWm(), this.l8f = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.H9g = !1
    }
    OnBeforeDestroy() {
        this.xbg.clear(), this.r9g && (this.Bbg?.GetPlayTween()?.UnregisterOnComplete(this.r9g), this.r9g = void 0), this.n9g && (this.Bbg?.GetPlayTween()?.UnregisterOnComplete(this.n9g), this.n9g = void 0), this.Do1 && (0, puerts_1.releaseManualReleaseDelegate)(this.Do1), this.R9g = void 0, this.b9g = void 0, this.GetSpine(2)?.ClearTracks(), this.GetSpine(2)?.AnimationComplete.Clear(), this.GetSpine(9)?.ClearTracks(), this.GetSpine(9)?.AnimationComplete.Clear(), this.l8f?.Clear(), this.l8f = void 0, this.H9g = !1
    }
    VWm() {
        this.Bbg = this.GetItem(1).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), this.kbg = this.GetItem(8).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass())
    }
    x3t() {
        var e = this.GetItem(7),
            t = this.GetItem(0);
        for (const l of this.pDe.Hexes.values()) {
            const n = EncircleUtils_1.EncircleUtils.HexPosToPlanePos(l.HexPos);
            var i = LguiUtil_1.LguiUtil.CopyItem(e, t),
                s = (i.SetActive(!0), this.Hbg(n));
            i.SetAnchorOffsetX(s.OffsetX), i.SetAnchorOffsetY(s.OffsetY);
            const o = new EncirclePlayMapItemView_1.EncirclePlayMapItemView;
            this.jbg(i, o).then(e => {
                o.SetPos(n.PosX, n.PosY);
                var t = EncircleUtils_1.EncircleUtils.PlanePosToKey(n.PosX, n.PosY);
                this.xbg.set(t, o), o.ChangeNorMap(l.MapId, t), l.Type === EncircleHexType_1.EncircleHexType.Monster && this.Nbg(l.MapId, o, !0)
            }).catch(e => {})
        }
        this.SetCurrentStepText(0);
        var r = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData(),
            h = EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().GetCurrentChallengeId();
        this.SetBestRecordStepTxt(r.GetChallengeRecord(h))
    }
    Hbg(e) {
        var t = Math.floor(this.pDe.Height / 2),
            i = Math.floor(this.pDe.Width / 2),
            s = this.GetItem(7),
            r = s.GetWidth(),
            s = s.GetHeight(),
            h = s * (this.pDe.Height % 2 == 0 ? .5 : 0);
        return {
            OffsetX: r * (this.pDe.Width % 2 == 0 ? .5 : 0) + (e.PosX - i) * r * 1.1 + ((e.PosY + 1) % 2 == 1 ? .55 * r : 0),
            OffsetY: -h + (-e.PosY + t) * s * .84
        }
    }
    pYc(e) {
        this.SetCurrentStepText(0);
        for (const i of e.values()) {
            var t = EncircleUtils_1.EncircleUtils.HexPosToPlanePos(i.HexPos),
                t = this.xbg.get(EncircleUtils_1.EncircleUtils.PlanePosToKey(t.PosX, t.PosY));
            t && (t.ChangeNorMap(i.MapId, EncircleUtils_1.EncircleUtils.HexPosToKey(i.HexPos)), i.Type === EncircleHexType_1.EncircleHexType.Monster) && this.Nbg(i.MapId, t, !0)
        }
    }
    async jbg(e, t) {
        await t.CreateThenShowByActorAsync(e.GetOwner(), e)
    }
    Nbg(e, t, i = !1, s = 1, r = !1, h = !1) {
        let l = void 0,
            n = void 0,
            o = void 0,
            _ = 1;
        if (e === MONSTER1_ITEM_ID) l = this.GetItem(1), n = this.Bbg, o = this.GetSpine(2), _ = 1;
        else {
            if (e !== MONSTER2_ITEM_ID) return;
            l = this.GetItem(8), n = this.kbg, o = this.GetSpine(9), _ = 2
        }
        l.SetUIActive(!0), 0 !== s && l?.SetUIItemScale(new UE.Vector(s, 1, 1));
        e = this.GetItem(0), s = e?.GetAnchorOffsetX() + t?.GetRootItem().GetAnchorOffsetX(), e = e?.GetAnchorOffsetY() + t?.GetRootItem().GetAnchorOffsetY();
        i ? (this.ResetSpineStatus(o), this.gzi(l), l?.SetAnchorOffsetX(s), l?.SetAnchorOffsetY(e), o?.SetAnimation(0, "idle", !0)) : this.G1a(l, n, o, s, e, r, h, _)
    }
    G1a(e, t, i, s, r, h, l, n) {
        var o = e.GetAnchorOffsetX(),
            _ = e.GetAnchorOffsetY();
        const c = t.GetPlayTween();
        c.from = Vector2D_1.Vector2D.Create(o, _).ToUeVector2D(), c.to = Vector2D_1.Vector2D.Create(s, r).ToUeVector2D();
        e = e.D_K2_GetComponentScale().X;
        let a = "",
            E = "",
            v = "";
        0 < e ? (a = "sleep", E = "sleep_start", v = "wake up") : e < 0 && (a = "sleep2", E = "sleep_start2", v = "wake up2"), o === s && _ === r ? (i.GetCurrent(0)?.getAnimationName() === a || i.GetCurrent(0)?.getAnimationName() === E ? (i.SetAnimation(0, v, !1), i.AnimationComplete.Add(() => {
            i.SetAnimation(0, "idle", !0)
        })) : i.SetAnimation(0, a, !0), EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().TryPushMoveToNextState()) : (this.Do1 = () => {
            l ? (c.from = Vector2D_1.Vector2D.Create(s, r).ToUeVector2D(), c.to = Vector2D_1.Vector2D.Create(1.3 * s, 1.3 * r).ToUeVector2D(), this.ResetSpineStatus(i), i.SetAnimation(0, "walk_away", !1), this.r9g && c.UnregisterOnComplete(this.r9g), this.n9g && c.UnregisterOnComplete(this.n9g), t.Stop(), t.Play(), i.AnimationComplete.Add(() => {
                this.mbg(), this.H9g = !1
            })) : (h ? (i.SetAnimation(0, E, !1), i.AnimationComplete.Add(() => {
                i.SetAnimation(0, a, !0)
            })) : i.SetAnimation(0, "idle", !0), this.mbg())
        }, 1 === n ? ((0, puerts_1.releaseManualReleaseDelegate)(this.Do1), this.r9g && c.UnregisterOnComplete(this.r9g), this.R9g = (0, puerts_1.toManualReleaseDelegate)(this.Do1), this.r9g = c.RegisterOnComplete(this.R9g)) : ((0, puerts_1.releaseManualReleaseDelegate)(this.Do1), this.n9g && c.UnregisterOnComplete(this.n9g), this.b9g = (0, puerts_1.toManualReleaseDelegate)(this.Do1), this.n9g = c.RegisterOnComplete(this.b9g)), l && (this.H9g = !0), t.Stop(), t.Play(), i.SetAnimation(0, "walk", !1))
    }
    gzi(e) {
        var t = e.GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
            i = t.Num();
        for (let e = 0; e < i; e++) t.Get(e).Stop()
    }
    ShowSuccessNiagara() {
        for (const e of this.xbg.values()) e && e.ShowSuccess()
    }
    SetMonsterDead(e) {
        let t = void 0;
        e === MONSTER1_ITEM_ID ? t = this.GetSpine(2) : e === MONSTER2_ITEM_ID && (t = this.GetSpine(9)), this.ResetSpineStatus(t), t?.SetAnimation(0, "die", !1)
    }
    mbg() {
        EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().TryPushMoveToNextState()
    }
    SetAllMonsterDead(e) {
        let t = void 0;
        for (const s of e) s === MONSTER1_ITEM_ID ? t = this.GetSpine(2) : s === MONSTER2_ITEM_ID && (t = this.GetSpine(9)), this.ResetSpineStatus(t), t?.SetAnimation(0, "die", !1), this.ShowSuccessNiagara();
        this.H9g = !0;
        const i = () => {
            t?.AnimationComplete.Remove(i), EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().ExecuteWin(), this.H9g = !1
        };
        t?.AnimationComplete.Add(i)
    }
    ChangeEncircleMap(i, s, r) {
        var h = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetMapItemType(i),
            l = EncircleUtils_1.EncircleUtils.HexPosToKey(s);
        if (h === EncircleHexType_1.EncircleHexType.Monster) {
            r && this.xbg.get(EncircleUtils_1.EncircleUtils.HexPosToKey(r))?.ChangeNorMap(0);
            var h = this.xbg.get(l),
                n = h.GetType();
            let e = !1,
                t = (n && n === EncircleHexType_1.EncircleHexType.Trap && (e = !0), !1);
            EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance().CheckIsBoundary(s) && (t = !0), h?.ChangeNorMap(i, l), this.Nbg(i, h, !1, this.s9g(r, s), e, t)
        } else this.xbg.get(l)?.ChangeNorMap(i, l)
    }
    s9g(e, t) {
        return e ? e === t ? 0 : 0 <= t.PosX - e.PosX ? 1 : -1 : 1
    }
    ShowItemMoveEffect(e, t) {
        e = this.xbg.get(e);
        e && e.ShowMonsterMoveEffect(t)
    }
    RefreshStepText() {
        0 < this.txg ? this.GetText(5).SetText(`<color=#fed966>${this.txg.toString()}</color>+` + this.Dai.toString()) : this.GetText(5).SetText(this.Dai.toString())
    }
    SetCurrentStepText(e) {
        this.Dai = e, this.RefreshStepText()
    }
    SetDifficultyStepTxt(e) {
        this.txg = e, this.RefreshStepText()
    }
    SetBestRecordStepTxt(e) {
        let t = e.toString();
        0 === e && (t = "--"), this.GetText(6).SetText(t)
    }
    ResetSpineStatus(e) {
        e.SetToSetupPose(), e.ClearTracks(), e.AnimationComplete.Clear()
    }
}
exports.EncirclePlayView = EncirclePlayView;
//# sourceMappingURL=EncirclePlayView.js.map