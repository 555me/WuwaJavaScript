"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CheckInteractionView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LguiUtil_1 = require("../../Module/Util/LguiUtil"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
class CheckInteractionButtonPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.NTt = e, this.$pt = void 0, this.nqe = () => {
            this.NTt()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.D20()
            ?.OnClickCallBack.Bind(this.nqe), this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this
                .GetRootItem())
    }
    OnBeforeDestroy() {
        this.D20()
            ?.OnClickCallBack.Unbind(), this.$pt?.Clear(), this.$pt = void 0
    }
    SetChecked(e) {
        this.GetItem(0)
            ?.SetUIActive(!e), this.GetItem(1)
            ?.SetUIActive(e), this.GetItem(2)
            ?.SetUIActive(e)
    }
    PlayStartSequence() {
        this.$pt?.PlayOrReplaySequenceByName("Start")
    }
    D20() {
        return this.GetRootActor()
            ?.GetComponentByClass(UE.UIButtonComponent.StaticClass())
    }
}
class CheckInteractionView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Lo = void 0, this.nx = void 0, this.G2e = 0, this.x20 = [],
            this.S$e = (0, puerts_1.$ref)(void 0), this.AYe = Vector2D_1.Vector2D.Create()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[CheckInteractionView] OnStart"), this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(() => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[CheckInteractionView] 点击关闭按钮");
                var e = Protocol_1.Aki.Protocol.TN0.create();
                e.jEs = this.Lo.SaveVarName, e.ONs = Protocol_1.Aki.Protocol.ONs.create(), e.ONs.iTs = 1, e
                    .ONs.oTs = this.G2e, Net_1.Net.Call(24264, e, e => {
                        e?.BEs === Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckDebug() && Log_1
                            .Log.Debug("LevelPlay", 26, "[CheckInteractionView] 上报变量成功")
                    }), this.CloseMe()
            }), this.GetItem(2)
            ?.SetUIActive(!1)
    }
    async OnBeforeStartAsync() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26,
                "[CheckInteractionView] OnBeforeStartAsync 开始"), await this.B20(), Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("LevelPlay", 26, "[CheckInteractionView] OnBeforeStartAsync 完成", ["ButtonCount",
                this.x20.length
            ])
    }
    OnBeforeDestroy() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[CheckInteractionView] OnBeforeDestroy", [
            "ButtonCount", this.x20.length
        ]), this.k20(), this.lqe?.Destroy(), this.lqe = void 0, this.nx?.Release(), this.nx = void 0
    }
    async B20() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26,
            "[CheckInteractionView] RebuildButtonsAsync 开始"), this.k20();
        var e = this.OpenParam,
            t = (this.Lo = e?.Config, this.nx !== e?.Context && (this.nx?.Release(), this.nx = e?.Context), this
                .Lo),
            i = this.GetItem(2),
            o = this.GetItem(1);
        if (t && i && o) {
            this.G2e = this.q20(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26,
                "[CheckInteractionView] 读取初始状态", ["SaveVarName", t.SaveVarName], ["CurrentState", this.G2e],
                ["InteractPointCount", t.InteractPoints.length]);
            var r = [];
            for (let e = 0; e < t.InteractPoints.length; e++) {
                var n = t.InteractPoints[e],
                    s = LguiUtil_1.LguiUtil.CopyItem(i, o);
                s.SetUIActive(!0);
                const a = e,
                    h = new CheckInteractionButtonPanel(() => {
                        this.G20(a)
                    });
                r.push(h.CreateThenShowByActorAsync(s.GetOwner())
                    .then(() => {
                        h.SetChecked(this.O20(a)), h.PlayStartSequence(), Log_1.Log.CheckDebug() &&
                            Log_1.Log.Debug("LevelPlay", 26, "[CheckInteractionView] 按钮创建完成", ["Index",
                                a
                            ], ["Checked", this.O20(a)])
                    })), this.x20.push({
                    Panel: h,
                    Point: n,
                    WorldPosition: this.F20(n)
                })
            }
            await Promise.all(r), this.N20(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26,
                "[CheckInteractionView] RebuildButtonsAsync 完成", ["ButtonCount", this.x20.length])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 26, "[CheckInteractionView] 重建按钮失败：参数不完整",
            ["HasConfig", !!t])
    }
    k20() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[CheckInteractionView] ClearButtons", [
            "Count", this.x20.length
        ]);
        for (const e of this.x20) e.Panel.Destroy();
        this.x20.length = 0
    }
    q20(e) {
        e = ModelManager_1.ModelManager.WorldModel?.GetWorldState(e.SaveVarName);
        return "number" != typeof e ? 0 : e
    }
    O20(e) {
        return 0 != (this.G2e & 1 << e)
    }
    F20(e) {
        e = e.InteractPointPos;
        return new UE.VectorDouble(e.X ?? 0, e.Y ?? 0, e.Z ?? 0)
    }
    G20(e) {
        var t, i = this.x20[e];
        i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[CheckInteractionView] 点击交互点", [
                "Index", e
            ], ["ActionCount", i.Point.ActionList.length], ["BeforeState", this.G2e]), 0 < i.Point
            .ActionList.length && this.nx && (t = LevelGeneralContextDefine_1.GeneralContext.Copy(this
            .nx)) && (ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(i.Point
                .ActionList, t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelPlay", 26,
                "[CheckInteractionView] 已执行交互点行为", ["Index", e]), this.G2e |= 1 << e, i.Panel.SetChecked(!
            0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[CheckInteractionView] 更新交互点状态",
                ["Index", e], ["AfterState", this.G2e])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "LevelPlay", 26, "[CheckInteractionView] 点击交互点失败：索引不存在", ["Index", e])
    }
    N20() {
        var e = Global_1.Global.CharacterController,
            t = ModelManager_1.ModelManager.BattleUiModel;
        if (e && t)
            for (const r of this.x20) {
                var i = UE.GameplayStatics.D_ProjectWorldToScreen(e, r.WorldPosition, this.S$e),
                    o = r.Panel.GetActive();
                r.Panel.SetUiActive(i), i ? (o || r.Panel.PlayStartSequence(), this.AYe.FromUeVector2D((0,
                        puerts_1.$unref)(this.S$e)), this.AYe.MultiplyEqual(t.ScreenPositionScale)
                    .AdditionEqual(t.ScreenPositionOffset), this.AYe.Y *= -1, r.Panel.GetRootItem()
                    .SetAnchorOffset(this.AYe.ToUeVector2D())) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "LevelPlay", 26, "[CheckInteractionView] 交互点不在屏幕前方，隐藏按钮")
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26,
                "[CheckInteractionView] 刷新按钮位置失败：缺少控制器或战斗UI模型"), this.V20(!1)
    }
    V20(e) {
        for (const t of this.x20) t.Panel.SetUiActive(e)
    }
}
exports.CheckInteractionView = CheckInteractionView;
//# sourceMappingURL=CheckInteractionView.js.map
