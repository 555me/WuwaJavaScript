"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBdBuffSelectViewModel = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class TrapDefenseBdBuffSelectViewModel
{

    constructor()
    {

        this.Model = void 0;
        this.BdBuffDataList = [];
        this.CurSelectBdBuffData = void 0;
        this.MaxRefreshCount = 1;
        this.RemainRefreshCount = 0;
        this.RefreshBuffCostNum = 0;
        this.ShowingViewProcess = !1;
        this.BackupIdList = []
    }
    static Create(e)
    {

        var t = new TrapDefenseBdBuffSelectViewModel;
        return t.Model = e, t
    }
    SetBuffList(e, t)
    {

        return this.BdBuffDataList.length = 0, e.forEach(e =>
        {

            e = this.Model.RougeModeData.BdBuffDataMap.get(e);
            e && this.BdBuffDataList.push(e)
        });
        this.SetSelectBuffId(t), !0
    }
    SetSelectBuffId(t)
    {

        var e = this.BdBuffDataList.find(e => e.Id === t);
        this.SetSelectBuff(e)
    }
    SetSelectBuff(e)
    {

        this.CurSelectBdBuffData?.GetBelongBdData().SetPreAddedBuff(void 0), (this.CurSelectBdBuffData = e)?.GetBelongBdData().SetPreAddedBuff(e), e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseBdBuffSelectChange, e; e.GetBelongBdData())
    }
    GetShowBdDataList()
    {

        return this.Model.GetCurInstToLevelData()?.GetShowBdList() ?? this.Model.RougeModeData.BdDataListIgnoreZero
    }
    GetRefreshBuffCostId()
    {

        return ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBattleGoldToItemId()
    }
    GetRefreshBuffCostRemainNum()
    {

        return this.Model.BattleData.GetGoldNum()
    }
    SetRefreshBuffCostNum(e)
    {

        this.RefreshBuffCostNum = e
    }
    SetMaxRefreshCount(e)
    {

        this.MaxRefreshCount = e
    }
    SetRemainRefreshCount(e)
    {

        this.RemainRefreshCount = e
    }
    GetRefreshBuffCostIconPath(e)
    {

        e = e ?? this.GetRefreshBuffCostId();
        return ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e)?.IconSmall ?? e.toString()
    }
    RefreshBuffIsEnoughCost(e)
    {

        var t = this.GetRefreshBuffCostRemainNum();
        return (e ?? this.RefreshBuffCostNum) <= t
    }
    OnOpenView()
    {

        this.ShowingViewProcess = !0
    }
    OnViewClose()
    {

        this.BdBuffDataList.length <= 0 ? this.Model.BdBuffSelectProcessFinish() : this.CurSelectBdBuffData && (this.CurSelectBdBuffData.GetBelongBdData().SetPreAddedBuff(void 0); this.CurSelectBdBuffData.IsStrengthenFinish() || this.Model.BdBuffSelectProcessFinish())
    }
    ViewProcessFinish()
    {

        this.ShowingViewProcess = !1
    }
    async RequestSureBuffSelect()
    {

        return !!this.CurSelectBdBuffData && (await this.Model.RequestBdBuffSelect(this.CurSelectBdBuffData.Id), !0)
    }
    async RequestUpdateBdBuffList()
    {

        return ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestBdBuffRefresh()
    }
}
exports.TrapDefenseBdBuffSelectViewModel = TrapDefenseBdBuffSelectViewModel;
//# sourceMappingURL=TrapDefenseBdBuffSelectViewModel.js.map
