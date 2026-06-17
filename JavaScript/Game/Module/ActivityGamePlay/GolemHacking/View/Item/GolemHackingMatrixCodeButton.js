"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingMatrixCodeButton = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GolemHackingGameDefine_1 = require("../../GolemHackingGameDefine");
class GolemHackingMatrixCodeButton extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(t) {
        super(), this.Proxy = t, this.CurData = void 0, this.OnHoverCallback = void 0, this.OnUnHoverCallback =
            void 0, this.OnClickedCallback = void 0, this.$pt = void 0, this.TDe = void 0, this.jYe = () => {
                if (this.GetButton(0)
                    ?.GetSelfInteractive() && this.Proxy.CheckCanInteractive()) {
                    if (0 !== this.Proxy.MatrixPressingTime)
                        if (400 < Time_1.Time.Now - this.Proxy.MatrixPressingTime) return;
                    this.CurData.IsUsed || (this.CurData.IsUsed = !0, this.UpdateState(), this.$pt
                        ?.PlayOrReplaySequenceByName("Sle"), this.OnClickedCallback && this
                        .OnClickedCallback(this.CurData.Index))
                }
            }, this.Hcp = () => {
                this.OnHoverCallback && this.OnHoverCallback(this.CurData.Index)
            }, this.jcp = () => {
                this.OnUnHoverCallback && this.OnUnHoverCallback(this.CurData.Index)
            }, this.mXp = () => {
                this.Proxy.IsMatrixPressing = !0, this.Proxy.MatrixPressingTime = Time_1.Time.Now, this
                    .OnHoverCallback && this.OnHoverCallback(this.CurData.Index)
            }, this.gXp = () => {
                this.Proxy.IsMatrixPressing = !1, this.OnUnHoverCallback && this.OnUnHoverCallback(this.CurData
                    .Index)
            }, this.fXp = () => {
                this.Proxy.IsMatrixPressing = !1, this.OnUnHoverCallback && this.OnUnHoverCallback(this.CurData
                    .Index)
            }, this.CXp = () => {
                this.Proxy.IsMatrixPressing && this.OnHoverCallback && this.OnHoverCallback(this.CurData.Index)
            }, this.pXp = () => {
                this.Proxy.IsMatrixPressing && this.OnUnHoverCallback && this.OnUnHoverCallback(this.CurData
                    .Index)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), Info_1.Info
            .IsMobileInputModel() && !Info_1.Info.IsInGamepad() ? (this.GetButton(0)
                ?.OnPointDownCallBack.Bind(this.mXp), this.GetButton(0)
                ?.OnPointUpCallBack.Bind(this.gXp), this.GetButton(0)
                ?.OnPointCancelCallBack.Bind(this.fXp), this.GetButton(0)
                ?.OnPointEnterCallBack.Bind(this.CXp), this.GetButton(0)
                ?.OnPointExitCallBack.Bind(this.pXp)) : (this.GetButton(0)
                ?.OnPointEnterCallBack.Bind(this.Hcp), this.GetButton(0)
                ?.OnPointExitCallBack.Bind(this.jcp))
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0, Info_1.Info.IsMobileInputModel() && !Info_1.Info.IsInGamepad() &&
            (this.GetButton(0)
                ?.OnPointDownCallBack.Unbind(), this.GetButton(0)
                ?.OnPointUpCallBack.Unbind(), this.GetButton(0)
                ?.OnPointCancelCallBack.Unbind()), this.GetButton(0)
            ?.OnPointEnterCallBack.Unbind(), this.GetButton(0)
            ?.OnPointExitCallBack.Unbind()
    }
    Refresh(t, i, s) {
        this.CurData = t;
        var t = this.Proxy.GetIndexDistance(t.Index);
        this.TDe && (this.TDe.Valid() && TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0), this
            .$pt?.IsPlayingSequence("Reset") && this.$pt.StopSequenceByKey("Reset", !1, !0), this.$pt
            ?.IsPlayingSequence("Start") && this.$pt.StopSequenceByKey("Start", !1, !0);
        const e = this.Proxy.IsRestart ? "Reset" : "Start";
        t <= 0 ? this.$pt?.PlayOrReplaySequenceByName(e) : (t = t * GolemHackingGameDefine_1
            .GOLEM_HACKING_START_ANIM_DELAY_PER_DISTANCE, this.TDe = TimerSystem_1.TimerSystem.Delay(() => {
                this.$pt?.PlayOrReplaySequenceByName(e)
            }, t)), this.UpdateState()
    }
    UpdateState() {
        this.GetItem(1)
            ?.SetUIActive(this.CurData.IsUsed), this.GetItem(2)
            ?.SetUIActive(!this.CurData.IsUsed), this.CurData.IsUsed || this.GetText(5)
            ?.SetText(this.CurData.Code)
    }
    OnCodeHover(t) {
        this.GetSprite(4)
            ?.SetUIActive(this.CurData.Code === t)
    }
    OnCodeUnHover() {
        this.GetSprite(4)
            ?.SetUIActive(!1)
    }
    UpdateBtnActiveState() {
        this.GetButton(0)
            ?.SetSelfInteractive(this.Proxy.CheckMatrixBtnSelfInteractive(this.CurData.Index))
    }
    SetHoverFakeVisibility(t) {
        this.GetSprite(6)
            ?.SetUIActive(t && !this.CurData.IsUsed)
    }
    GetFirstUiItemWithNavListener() {
        var t = this.GetRootItem(),
            i = t.GetOwner();
        if (i) {
            var s = UE.TsUiNavigationBehaviorListener_C.StaticClass();
            if (i.GetComponentByClass(s)) return t;
            var t = (0, puerts_1.$ref)(void 0),
                e = (i.GetAttachedActorDescendants(t, !0), (0, puerts_1.$unref)(t)),
                h = e.Num();
            for (let t = 0; t < h; t++) {
                var r = e.Get(t);
                if (r?.IsValid() && r.GetComponentByClass(s)) {
                    r = r.GetComponentByClass(UE.UIItem.StaticClass());
                    if (r) return r
                }
            }
        }
    }
}
exports.GolemHackingMatrixCodeButton = GolemHackingMatrixCodeButton;
//# sourceMappingURL=GolemHackingMatrixCodeButton.js.map
