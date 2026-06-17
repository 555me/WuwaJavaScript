"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleUiFormationData = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
followerMap = new Map([[658750002, 1], [658750003, 1], [65875e4, 2]]);
class FollowHudInfo
{

    constructor(e, t)
    {

        this.HudUnitType = e;
        this.EventName = t
    }
}
const followTypeToHudInfo = new Map([[1, new FollowHudInfo(1, EventDefine_1.EEventName.SetFollowShootAimVisible)], [3, new FollowHudInfo(2, EventDefine_1.EEventName.SetFollowShootAutoAimVisible)], [4, new FollowHudInfo(3, EventDefine_1.EEventName.SetFollowShootAutoAimVisible)], [5, new FollowHudInfo(9, EventDefine_1.EEventName.SetTDFollowShootAimVisible)], [6, new FollowHudInfo(4, EventDefine_1.EEventName.SetFollowShootAutoAimVisible)], [7, new FollowHudInfo(11, EventDefine_1.EEventName.SetFollowShootAutoAimVisible)]]);
class BattleUiFormationData
{

    constructor()
    {

        this.sXe = void 0;
        this.EnvironmentPropertyList = [];
        this.UiEnvironmentPropertyMap = new Map;
        this.gU = !1;
        this.ORn = void 0;
        this.doh = 0;
        this.Dog = "";
        this.Coh = !1;
        this.buc = !1;
        this.$C1 = !1
    }
    Init()
    {

        this.gU = !0;
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("EnvironmentPropertyInfoPath");
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.DataTable; e =>
        {

            if (this.gU && (this.sXe = e))
            {

                var t = new Array;
                DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(e, t);
                for (const n of t)
                {

                    var o;
                    i = Number(n);
                    i && (o = DataTableUtil_1.DataTableUtil.GetDataTableRow(e, n); this.UiEnvironmentPropertyMap.set(i, o); this.EnvironmentPropertyList.push(i))
                }
            }
        })
    }
    OnLeaveLevel()
    {}
    Clear()
    {

        this.gU = !1;
        this.sXe = void 0;
        this.EnvironmentPropertyList.length = 0;
        this.UiEnvironmentPropertyMap.clear();
        this.FRn();
        this.AutoMovingSettingEnable = !1
    }
    GetUiEnvironmentProperty(e)
    {

        if (this.gU) return GlobalData_1.GlobalData.IsPlayInEditor ? DataTableUtil_1.DataTableUtil.GetDataTableRow(this.sXe, e.toString()) : this.UiEnvironmentPropertyMap.get(e)
    }
    AddFollower(t)
    {

        if (t !== this.ORn)
        {

            this.FRn();
            var o = (this.ORn = t).Entity.GetComponent(238);
            let e = o?.FollowShooterConfig?.AimType;
            e = e || (followerMap.get(t.PbDataId) ?? 0);
            this.doh = e;
            this.Dog = o?.FollowShooterConfig?.SightResId ?? "";
            this.goh(o?.GetEnable() ?? !1)
        }
    }
    RefreshFollowerConfig(e)
    {

        this.FRn();
        this.AddFollower(e)
    }
    RemoveFollower()
    {

        this.FRn()
    }
    ChangePlayerFollowerEnable(e)
    {

        this.ORn && this.goh(e)
    }
    goh(e)
    {

        var t;
        this.Coh !== e && (this.Coh = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiFollowerAimStateChanged, e; 0 === this.doh), followTypeToHudInfo.has(this.doh)) && (t = followTypeToHudInfo.get(this.doh); this.Coh && ControllerHolder_1.ControllerHolder.HudUnitController.TryCreateHud(t.HudUnitType), EventSystem_1.EventSystem.Emit(t.EventName, e))
    }
    GetFollowType()
    {

        return this.doh
    }
    GetSightResId()
    {

        return this.Dog
    }
    GetFollowerAiming()
    {

        return this.Coh && 2 !== this.doh
    }
    GetFollowerEnable()
    {

        return this.Coh
    }
    GetFollowerEntityHandle()
    {

        return this.ORn
    }
    FRn()
    {

        this.Coh && this.goh(!1);
        this.ORn = void 0, followTypeToHudInfo.has(this.doh) && ControllerHolder_1.ControllerHolder.HudUnitController.TryDestroyHud(followTypeToHudInfo.get(this.doh).HudUnitType);
        this.doh = 0
    }
    get AutoMovingSettingEnable()
    {

        return this.buc
    }
    set AutoMovingSettingEnable(e)
    {

        this.buc !== e && (this.buc = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AutoMovingSettingChanged, e))
    }
    get AutoSprintSettingEnable()
    {

        return this.$C1
    }
    set AutoSprintSettingEnable(e)
    {

        this.$C1 !== e && (this.$C1 = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AutoSprintSettingChanged, e))
    }
}
exports.BattleUiFormationData = BattleUiFormationData;
//# sourceMappingURL=BattleUiFormationData.js.map
