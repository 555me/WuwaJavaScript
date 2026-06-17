"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleUniqueBuffView = void 0;
const Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
BattleVisibleChildView_1 = require("./BattleChildView/BattleVisibleChildView");
BuffItem_1 = require("./BuffItem");
BuffItemContainer_1 = require("./BuffItemContainer");
TopBuffBuLing_1 = require("./TopBuff/TopBuffBuLing");
TopBuffYouHu_1 = require("./TopBuff/TopBuffYouHu");
roleClassMap = new Map([[1106, TopBuffYouHu_1.TopBuffYouHu], [1307, TopBuffBuLing_1.TopBuffBuLing]]);
class RoleUniqueBuffView extends BattleVisibleChildView_1.BattleVisibleChildView
{

    constructor()
    {

        super(...arguments);
        this.mkn = new BuffItemContainer_1.BuffItemContainer;
        this.S4u = void 0;
        this.E0 = void 0;
        this.Edt = void 0;
        this.Sdt = new Map;
        this.FXa = new Set;
        this.kpe = () =>
        {

            this.jgd();
            this.Hgd()
        }
    }
    OnStart()
    {

        super.OnStart();
        this.InitChildType(45);
        this.E4u();
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("RoleUniqueBuffItemCount");
        this.mkn.Init(this.RootItem, e, !1, !0, !0; this.S4u.GetRootItem());
        this.Ore()
    }
    OnBeforeDestroy()
    {

        this.Refresh(void 0);
        this.I4u();
        this.Edt = void 0;
        for (const e of this.Sdt.values()) e.Destroy()
    }
    Reset()
    {

        this.kre(), super.Reset()
    }
    E4u()
    {

        this.S4u = new BuffItem_1.BuffItem(this.RootItem);
        this.S4u.ActivateExceedTip()
    }
    I4u()
    {

        this.S4u && (this.S4u.DestroyCompatible(); this.S4u = void 0)
    }
    Refresh(e)
    {

        this.E0 = e?.EntityHandle?.Id ?? 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "开始切换角色特殊buff条", ["entityId";
this.E0]), e ? (this.mkn.RefreshBuff(e?.EntityHandle); this.$gd(e)) : this.mkn.ClearAll();
        this.Hgd()
    }
    Tick(e)
    {

        this.mkn.Tick(e);
        for (const t of this.Sdt.values()) t.Tick(e)
    }
    AddBuff(e, t)
    {

        this.mkn.AddBuffByCue(e, t, !0)
    }
    RemoveBuff(e, t)
    {

        this.mkn.RemoveBuffByCue(e, t, !0)
    }
    OnRemoveEntity(e)
    {

        var t = this.Sdt.get(e);
        t ? (t.Destroy(); this.Sdt.delete(e); this.Edt === t && (this.Edt = void 0)) : this.FXa.delete(e)
    }
    Ore()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiAllRoleDataChanged; this.kpe)
    }
    kre()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiAllRoleDataChanged; this.kpe)
    }
    jgd()
    {

        for (const t of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0))
        {

            var e = t.EntityHandle?.Id;
            e && (e = ModelManager_1.ModelManager.BattleUiModel.GetRoleData(e)) && this.$gd(e)
        }
    }
    async $gd(e)
    {

        var t;
        i = e.EntityHandle?.Id;
        !i || this.Sdt.has(i) || this.FXa.has(i) || ((t = e.CreatureRoleId) && (t = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(t); t = roleClassMap.get(t)) ? (t = new t; this.Sdt.set(i, t), await t.InitAsync(this.RootItem, e)) : this.FXa.add(i))
    }
    Hgd()
    {

        for (var [e, t] of this.Sdt) e === this.E0 ? (t.SetVisible(!0); this.Edt = t) : t.SetVisible(!1)
    }
}
exports.RoleUniqueBuffView = RoleUniqueBuffView;
//# sourceMappingURL=RoleUniqueBuffView.js.map
