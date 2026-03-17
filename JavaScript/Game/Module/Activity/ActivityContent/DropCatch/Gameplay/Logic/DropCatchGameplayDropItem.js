"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayDropItem = void 0;
const AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    DropCatchGameplayDropItemView_1 = require("../Views/DropCatchGameplayDropItemView"),
    DropCatchGameplayHelper_1 = require("./DropCatchGameplayHelper");
class DropCatchGameplayDropItem {
    constructor() {
        this.NUe = 0, this.ETt = 0, this.cWg = 0, this.Ist = 0, this.WU = Vector2D_1.Vector2D.Create(), this.dWg = Vector2D_1.Vector2D.Create(), this.mWg = {
            Left: 0,
            Right: 0,
            Top: 0,
            Bottom: 0
        }, this.Yzt = void 0, this.nx = void 0, this.AAe = 0, this.fWg = 0, this.fCC = void 0, this.NCC = 0
    }
    async OnInit(t) {
        this.nx = t.Context, this.NUe = t.InstanceId, this.ETt = t.ItemId;
        var i = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(this.ETt);
        i ? (this.cWg = i.EffectType, this.Ist = i.MoveSpeed, this.dWg.Set(i.Size[0], i.Size[1]), this.WU.Set(t.PosX, t.PosY), this.AAe = i.Score, this.fWg = i.Energy, this.fCC = i.NiagaraType, this.NCC = i.ItemTemplate, this.Yzt || await this.SHe(), (t = this.nx.GetProxy().GetGameplayView()?.GetDropItemLayer(i.Priority)) ? (this.Yzt?.GetRootItem().SetUIParent(t), this.Yzt.OpenParam = this.ETt, this.Yzt?.Show(), this.gWg(0), this.CWg()) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "GetDropItemLayer is null", ["Priority", i.Priority])) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "ItemConfig is null", ["ItemId", this.ETt])
    }
    async SHe() {
        this.Yzt = new DropCatchGameplayDropItemView_1.DropCatchGameplayDropItemView, await this.Yzt.CreateByResourceIdAsync("UiItem_GoldCatchPnlDropItem")
    }
    OnTick(t) {
        this.gWg(t), this.CWg()
    }
    gWg(t) {
        t = this.WU.Y - this.Ist * t;
        this.pWg(t) || (this.vWg(), this.WU.Y = t, this.Yzt?.GetRootItem().SetAnchorOffset(this.WU.ToUeVector2D(!0)))
    }
    CWg() {
        DropCatchGameplayHelper_1.DropCatchGameplayHelper.CalculateBounds(this.WU, this.dWg, this.mWg)
    }
    pWg(t) {
        return t + this.dWg.Y / 2 < this.nx.GetGameplayArea().MinY && (this.nx.GetGameplayDropItemMgr().RecycleDropItem(this.NUe), !0)
    }
    vWg() {
        var t = this.nx.GetGameplayRoleMgr().GetRole();
        t ? this.mWg.Bottom <= t.GetBowlBounds().Top ? this.nx.GetGameplayCollisionMgr().AddCheckCollisionDropItemInstanceId(this.NUe) : this.mWg.Top < t.GetBowlBounds().Bottom && this.nx.GetGameplayCollisionMgr().RemoveCheckCollisionDropItemInstanceId(this.NUe) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "Role is null")
    }
    GetItemBounds() {
        return this.mWg
    }
    GetInstanceId() {
        return this.NUe
    }
    GetItemId() {
        return this.ETt
    }
    OnCollision(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "道具与角色碰撞", ["ItemId", this.ETt], ["InstanceId", this.NUe], ["RoleId", t.GetRoleId()]), 1 === this.cWg ? t.IsInShield() ? t.RemoveShield() : "InSkill" !== t.GetSkillState() && (this.yWg(), this.OnAddScore(), this.OnAddEnergy()) : (this.yWg(), this.OnAddScore(), this.OnAddEnergy()), this.OnPerformance(), this.nx.GetGameplayDropItemMgr().RecycleDropItem(this.NUe), this.nx.GetProxy().AddDropItemRecord(this.NCC)
    }
    OnAddScore() {
        0 !== this.AAe && this.nx.GetProxy().AddScore(this.AAe)
    }
    OnAddEnergy() {
        this.nx.GetGameplayRoleMgr().GetRole()?.AddEnergy(this.fWg, !0)
    }
    yWg() {
        this.nx.GetGameplayCommandMgr().ExecuteDropItemEffectCommand(this.ETt)
    }
    OnPerformance() {
        switch (2 === this.fCC && this.nx.GetProxy().GetGameplayView()?.GetRoleView()?.GetFxView()?.PlayAdd(), this.nx.GetProxy().GetGameplayView()?.CreateDropItemFxView(this.fCC, this.WU), this.NCC) {
            case 3:
                AudioSystem_1.AudioSystem.PostEvent("play_ui_goldcatch_efx_debuff");
                break;
            case 4:
            case 5:
            case 6:
                AudioSystem_1.AudioSystem.PostEvent("play_ui_goldcatch_com_tip")
        }
    }
    OnRecycle() {
        this.Yzt?.Hide()
    }
    Destroy() {
        this.Yzt?.Destroy(), this.Yzt = void 0
    }
}
exports.DropCatchGameplayDropItem = DropCatchGameplayDropItem;
//# sourceMappingURL=DropCatchGameplayDropItem.js.map