"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MapRogueOpRoleBuffBondLinkId = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
MapRogueOp_1 = require("./MapRogueOp");
class MapRogueOpRoleBuffBondLinkId extends MapRogueOp_1.MapRogueOp
{

    constructor()
    {

        super(...arguments);
        this.UpdateViewFunc = void 0;
        this.StepSize = 2;
        this.MaxSelectCount = 0;
        this.CurrentSelectCount = 0;
        this.Priority = 0;
        this.Ujt = !1;
        this.HJu = void 0
    }
    ToString()
    {

        return `[RoleBuff] IncId:${

this.IncId
} Type:${

this.Data.LE1?.QEc?.hIc
} Cur:${

this.CurrentSelectCount
} Max:${

this.MaxSelectCount
} Lock:` + this.Ujt
    }
    OnUpdate()
    {

        this.UpdateViewFunc?.();
        this.Ujt = !1
    }
    OnStartExecute(e)
    {

        this.Data.LE1.QEc && this.$Ju("RogueBattleRoleBuffSelectView")
    }
    GetGainDataList()
    {

        return this.Data.LE1?.QEc?.fIc ?? []
    }
    OnExecute(e)
    {

        if (1 === this.CurrentStep)
        {

            var i = this.Data.LE1.Al1;
            s = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(i.zm1);
            o = i.Zm1 - i.Jm1;
            let t = !1;
            for (const r of s.BondIds)
            {

                let e = i.Pl1.find(e => e.v9n === r);
                if (e = e || ModelManager_1.ModelManager.RogueBattleModel.GetRoleBondDataById(r), ModelManager_1.ModelManager.RogueBattleModel.GetRoleBondPreviewDataById(e.v9n, o, e.F6n, e.Whc).F6n !== e.F6n)
                {

                    t = !0;
                    break
                }
            }
            void(t ? this.$Ju("RogueBattleRoleStarUpView") : this.Execute(e))
        }
        else 2 === this.CurrentStep ? 0 === this.Data.LE1.On1.length ? this.Execute(e) : this.$Ju("RogueBattleLinkUnlockView") : 3 === this.CurrentStep && this.ExecuteOp(e =>
        {

            e || (this.Ujt = !1)
        })
    }
    $Ju(t)
    {

        UiManager_1.UiManager.OpenView(t; this.IncId; e =>
        {

            this.WJu(), e && (this.HJu = t)
        })
    }
    WJu()
    {

        this.HJu && ((UiManager_1.UiManager.IsViewOpen(this.HJu) || UiManager_1.UiManager.IsViewHide(this.HJu)) && UiManager_1.UiManager.CloseView(this.HJu); this.HJu = void 0)
    }
    Select(e)
    {

        this.Ujt || (this.Ujt = !0; this.OpExecuteClientId = e)
    }
    OnFinish(e)
    {}
    OnDelete(e)
    {

        this.WJu()
    }
    OnBeforeStartExecuteCheck(e)
    {

        for (const t of ModelManager_1.ModelManager.MapRogueModel.GetOpDataByType(Protocol_1.Aki.Protocol.OEc.Proto_RollBuffBondLinkId))
            if (t.IsStartExecute) return !1;
        return !0
    }
}
exports.MapRogueOpRoleBuffBondLinkId = MapRogueOpRoleBuffBondLinkId;
//# sourceMappingURL=MapRogueOpRoleBuffBondLinkId.js.map
