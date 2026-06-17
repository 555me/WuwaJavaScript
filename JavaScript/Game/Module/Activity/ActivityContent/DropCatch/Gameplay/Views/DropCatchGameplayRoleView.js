"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayRoleView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    DropCatchGameplayRoleFxView_1 = require("./DropCatchGameplayRoleFxView"),
    ROLE_FX_OFFSET = 12;
class DropCatchGameplayRoleView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.rkC = {
                idle_bowl_R: "idle_R",
                idle_R: "idle_R",
                idle_bowl_L: "idle_L",
                idle_L: "idle_L",
                walk_bowl_R: "walk_R",
                walk_R: "walk_R",
                walk_bowl_L: "walk_L",
                walk_L: "walk_L"
            }, this.g8C = {
                idle_bowl_R: "idle_nothing_R",
                idle_R: "idle_nothing_R",
                idle_bowl_L: "idle_nothing_L",
                idle_L: "idle_nothing_L",
                walk_bowl_R: "walk_nothing_R",
                walk_R: "walk_nothing_R",
                walk_bowl_L: "walk_nothing_L",
                walk_L: "walk_nothing_L"
            }, this.okC = new Set(["idle_bowl_R", "idle_bowl_L", "walk_bowl_R", "walk_bowl_L"]), this.SqC =
            new Set(["idle_R", "idle_bowl_R", "walk_R", "walk_bowl_R"]), this.FEC = void 0, this
            .PosChangeCallback = void 0, this.nkC = 0, this.kG = Vector_1.Vector.Create(0, .322, .322), this
            .TDe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.SpineSkeletonAnimationComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.SpineSkeletonAnimationComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await this.RefreshSpine()
    }
    OnStart() {}
    skC(e) {
        this.kG.X = e, this.GetItem(4)
            ?.SetUIItemScale(this.kG.ToUeVectorOld(!0))
    }
    UpdateRolePos(e) {
        this.GetRootItem()
            .SetAnchorOffset(e.ToUeVector2D(!0)), this.PosChangeCallback?.(e.X)
    }
    PlayAnimation(e) {
        let i = this.rkC[e].toString();
        3 === this.OpenParam.RoleId && (i = this.g8C[e]), this.GetSpine(0)
            ?.SetAnimation(0, i, !0), this.okC.has(e) ? (this.GetSpine(3)
                ?.SetAnimation(0, e, !0), this.skC(this.nkC)) : this.skC(0), this.UpdateFxOffset(e)
    }
    GetFxView() {
        return this.FEC
    }
    async CreateFxView() {
        this.FEC = new DropCatchGameplayRoleFxView_1.DropCatchGameplayRoleFxView, await this.FEC
            .CreateThenShowByResourceIdAsync("UiItem_RoleFx", this.GetItem(2))
    }
    async RefreshSpine() {
        var e, i;
        this.OpenParam && (e = this.OpenParam, (i = ConfigManager_1.ConfigManager.DropCatchConfig
            ?.GetDropCatchRoleById(e.RoleId)) ? (this.akC(i.RoleSizeBiasNew, {
            Width: i.RoleSize[0],
            Height: i.RoleSize[1]
        }, i.BowlSizeBiasNew, {
            Width: i.BowlSize[0],
            Height: i.BowlSize[1]
        }), this.nkC = i.BowlSpineScaleX, await this.SetSpineAssetByPath(i.SpineAtlasPath, i
            .SpineSkeletonDataPath, this.GetSpine(0))) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "DropCatch", 87, "RoleConfig not found", ["RoleId", e.RoleId]))
    }
    UpdateFxOffset(e) {
        this.SqC.has(e) ? this.FEC?.GetRootItem()
            .SetAnchorOffsetX(ROLE_FX_OFFSET) : this.FEC?.GetRootItem()
            .SetAnchorOffsetX(-ROLE_FX_OFFSET)
    }
    SetChangeColor(e, i, t) {
        const _ = UE.Color.FromHex(i);
        this.GetItem(7)
            ?.SetChangeColor(e, _), this.GetItem(4)
            ?.SetChangeColor(e, _), this.jm(), t && (this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                this.GetItem(7)
                    ?.SetChangeColor(!e, _), this.GetItem(4)
                    ?.SetChangeColor(!e, _)
            }, t * TimeUtil_1.TimeUtil.InverseMillisecond))
    }
    jm() {
        TimerSystem_1.GameplayTimerSystem.Has(this.TDe) && TimerSystem_1.GameplayTimerSystem.Remove(this.TDe),
            this.TDe = void 0
    }
    OnBeforeHide() {
        this.FEC?.ResetView()
    }
    OnBeforeDestroy() {
        this.jm()
    }
    akC(e, i, t, _) {
        ControllerHolder_1.ControllerHolder.DropCatchGameplayController.EnableDebug ? (this.GetItem(5)
            ?.SetUIActive(!0), this.GetItem(6)
            ?.SetUIActive(!0), this.GetItem(5)
            ?.SetAnchorOffsetX(e[0]), this.GetItem(5)
            ?.SetAnchorOffsetY(e[1]), this.GetItem(5)
            ?.SetWidth(i.Width), this.GetItem(5)
            ?.SetHeight(i.Height), this.GetItem(6)
            ?.SetAnchorOffsetX(t[0]), this.GetItem(6)
            ?.SetAnchorOffsetY(t[1]), this.GetItem(6)
            ?.SetWidth(_.Width), this.GetItem(6)
            ?.SetHeight(_.Height)) : (this.GetItem(5)
            ?.SetUIActive(!1), this.GetItem(6)
            ?.SetUIActive(!1))
    }
}
exports.DropCatchGameplayRoleView = DropCatchGameplayRoleView;
//# sourceMappingURL=DropCatchGameplayRoleView.js.map
