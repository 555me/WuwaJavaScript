"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
KurotatoBattleData_1 = require("./Data/KurotatoBattleData");
class KurotatoModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.RcC = -1;
        this.yxd = 0;
        this.nbp = 0;
        this.BattleData = KurotatoBattleData_1.KurotatoBattleData.Create();
        this.bcC = 0;
        this.LcC = !1;
        this.wcC = [];
        this.PcC = 0;
        this.AcC = 0;
        this.DcC = 0;
        this.UcC = 0;
        this.TAu = [];
        this.xcC = new Map;
        this.BcC = [];
        this.kcC = 0;
        this.dFe = 10001;
        this.Lyp = void 0
    }
    SetStepData(t)
    {

        switch (t._wd && (this.RcC = 0), t.fJg && (this.RcC = 1), t.gJg && (this.RcC = 2), t.CJg && (this.RcC = 3), t.pJg && (this.RcC = 4); this.RcC)
        {

            case 0:
                this.bcC = t._wd.SJg;
                this.nbp = this.BattleData.GetRoleLevel();
                break;
            case 1:
                break;
            case 2:
                this.LcC = t.gJg.TJg
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnStepChanged; this.RcC)
    }
    GetStep()
    {

        return this.RcC
    }
    SetCurLevelId(t)
    {

        this.yxd = t
    }
    GetCurLevelId()
    {

        return this.yxd
    }
    SetCurWaveStartLevel(t)
    {

        this.nbp = t
    }
    GetCurWaveStartLevel()
    {

        return this.nbp
    }
    GetIsEndlessWave()
    {

        return 2 === this.BattleData.GetBatchType()
    }
    get CurWaveNum()
    {

        return this.BattleData.GetBatch()
    }
    GetWaveDuration()
    {

        return this.bcC
    }
    GetHasEndlessModeSelection()
    {

        return this.LcC
    }
    GetRefreshCost()
    {

        return this.kcC
    }
    GetRoleId()
    {

        return this.dFe
    }
    GetUpgradeRewardData()
    {

        return this.wcC
    }
    GetChestItemId()
    {

        return this.PcC
    }
    GetChestSoldPrice()
    {

        return this.AcC
    }
    GetChestRewardIndex()
    {

        return this.DcC
    }
    GetChestRewardCount()
    {

        return this.UcC
    }
    GetShopData()
    {

        return this.TAu
    }
    GetHoldItemData()
    {

        return [...this.xcC.keys()].map(t => (
        {

            ItemId: t,
            Count: this.xcC.get(t)
        })).filter(t => 0 < t.Count)
    }
    GetHoldItemCount(t)
    {

        return this.xcC.get(t) ?? 0
    }
    GetHoldWeaponData()
    {

        return this.BcC
    }
    GetWeaponDataByIncId(e)
    {

        return this.BcC.find(t => t.IncId === e)
    }
    GetWeaponBuildLevelByBuildId(s)
    {

        const i = ConfigManager_1.ConfigManager.KurotatoConfig;
        return this.BcC.reduce((t, e) =>
        {

            e = i.GetWeaponConfigByWeaponId(e.WeaponId).GroupId;
            return i.GetWeaponGroupById(e).WeaponBuildIds.includes(s) ? t + 1 : t
        }, 0)
    }
    SetRoleId(t)
    {

        this.dFe = t
    }
    SetUpgradeRewardData(t)
    {

        this.wcC = t.MJg;
        this.kcC = t.fm1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnUpgradeRewardDataChanged)
    }
    SetChestRewardData(t, e, s, i)
    {

        this.PcC = t;
        this.AcC = e;
        this.DcC = s;
        this.UcC = i, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnChestRewardDataChanged)
    }
    SetShopData(t)
    {

        this.TAu = t.RJg;
        this.kcC = t.fm1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnShopDataChanged)
    }
    UpdateItem(t, e)
    {

        0 === t.Count ? this.xcC.delete(t.ItemId) : this.xcC.set(t.ItemId, t.Count), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnItemUpdate, t.ItemId, e)
    }
    UpdateWeapon(t)
    {

        this.BcC = t.xJg.map(t => (
        {

            WeaponId: t.zys,
            IncId: t.w5n
        })), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnWeaponUpdate)
    }
    GetMonsterTagMap()
    {

        return this.Lyp || (this.Lyp = new Map, ConfigManager_1.ConfigManager.KurotatoConfig.GetAllMonsterTagList().forEach(t =>
        {

            this.Lyp.set(t.Id, t)
        }));
        this.Lyp
    }
    GetActivityId()
    {

        return 109500001
    }
    IsActivityOn()
    {

        return 0 !== this.GetActivityId()
    }
    GetRogueCurrencyItemId()
    {

        return this.GetActivityConfig()?.CurrencyItemId ?? 0
    }
    GetActivityConfig()
    {

        if (this.IsActivityOn()) return ConfigManager_1.ConfigManager.KurotatoConfig.GetActivityConfig(this.GetActivityId())
    }
}
exports.KurotatoModel = KurotatoModel;
//# sourceMappingURL=KurotatoModel.js.map
