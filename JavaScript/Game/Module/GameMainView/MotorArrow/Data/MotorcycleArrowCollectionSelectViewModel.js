"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleArrowCollectionSelectViewModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiManager_1 = require("../../../../Ui/UiManager");
MotorcycleArrowCollectionItemData_1 = require("./MotorcycleArrowCollectionItemData");
class MotorcycleArrowCollectionSelectViewModel
{

    constructor()
    {

        this.Model = void 0;
        this.CollectionList = [];
        this.CurSelectCollectionItem = void 0;
        this.SubLevelIndex = 0;
        this.WaveGroupIndex = 0;
        this.BossId = 0;
        this.MaxRefreshCount = 0;
        this.RemainRefreshCount = 0;
        this.ShowingViewProcess = !1;
        this.PendingData = [];
        this.dgt = new Map;
        this.ecg = new Map
    }
    static Create(t)
    {

        var e = new MotorcycleArrowCollectionSelectViewModel;
        return e.Model = t, e
    }
    PushPendingData(t)
    {

        this.PendingData.push(t)
    }
    SetCollectionList(t)
    {

        return this.SubLevelIndex = t.yjf;
        this.WaveGroupIndex = t.vjf;
        this.BossId = t.pPf;
        this.UpdateDrop(t.xQf);
        this.SetSelectCollectionId(void 0);
        this.RemainRefreshCount = this.MaxRefreshCount, !0
    }
    UpdateDrop(t)
    {

        this.CollectionList.length = 0;
        for (const o of t)
        {

            var e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetCollectionItemConfigById(o.UQf);
            e ? (e = MotorcycleArrowCollectionItemData_1.MotorcycleArrowCollectionItemData.Create(e, o.l8n); this.CollectionList.push(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("UiModel", 85, "[摩托战斗]不存在的藏品配置", ["Id", o.UQf])
        }
    }
    SetSelectCollectionId(e)
    {

        var t = this.CollectionList.find(t => t.Id === e);
        this.SetSelectCollectionItem(t)
    }
    SetSelectCollectionItem(t)
    {

        this.CurSelectCollectionItem = t
    }
    SetMaxRefreshCount(t)
    {

        this.MaxRefreshCount = t
    }
    SetRemainRefreshCount(t)
    {

        this.RemainRefreshCount = t
    }
    OnOpenView()
    {

        this.ShowingViewProcess = !0
    }
    OnViewClose()
    {

        this.ShowingViewProcess = !1, 0 < this.PendingData.length && (this.SetCollectionList(this.PendingData.shift()), UiManager_1.UiManager.OpenView("MotorcycleArrowCollectionSelectView", this))
    }
    ViewProcessFinish()
    {

        this.ShowingViewProcess = !1
    }
    get Controller()
    {

        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController
    }
    async RequestCollectionSelect()
    {

        return !!this.CurSelectCollectionItem && await this.Controller.RequestCollectionSelect(this; this.CurSelectCollectionItem)
    }
    async RequestUpdateCollectionList()
    {

        return !(this.RemainRefreshCount <= 0 || (await this.Controller.RequestCollectionRefresh(this), 0))
    }
    AddItemData(t)
    {

        var e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetCollectionItemConfigById(t);
        if (e)
        {

            var o = this.dgt.get(e.Id);
            if (o) this.ecg.get(e.Type).AddItemData(o, !1);
            else
            {

                o = MotorcycleArrowCollectionItemData_1.MotorcycleArrowCollectionItemData.Create(e, 0);
                e = (this.dgt.set(e.Id, o), e.Type);
                let t = this.ecg.get(e);
                t || (t = new MotorcycleArrowCollectionItemData_1.MotorcycleArrowCollectionTypeItemData(e); this.ecg.set(e, t)), t.AddItemData(o, !0)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("UiModel", 85, "[摩托战斗]不存在的藏品配置", ["Id", t])
    }
    GetSortedMotorFightItemTypeList()
    {

        var t = [...this.ecg.values()];
        return t.sort((e, o) =>
        {

            if (e.TotalCount !== o.TotalCount) return o.TotalCount - e.TotalCount;
            for (let t = MotorcycleArrowCollectionItemData_1.MAX_QUALITY; 1 <= t; t--)
                if (e.GetItemNumWithQuality(t) !== o.GetItemNumWithQuality(t)) return o.GetItemNumWithQuality(t) - e.GetItemNumWithQuality(t);
            return 0
        }), t.map(t => t.Type)
    }
    GetMotorFightItemDataListByType(t)
    {

        t = this.ecg.get(t)?.ItemList;
        if (t) return t.sort((t, e) => t.Config.Quality !== e.Config.Quality ? e.Config.Quality - t.Config.Quality : t.Num !== e.Num ? e.Num - t.Num : e.Id - t.Id)
    }
    GetAllMotorFightItemData()
    {

        return [...this.dgt.values()]
    }
    IsMotorFightItemEmpty()
    {

        return this.dgt.size <= 0
    }
    Clear()
    {

        this.dgt.clear();
        this.ecg.clear();
        this.PendingData.length = 0
    }
}
exports.MotorcycleArrowCollectionSelectViewModel = MotorcycleArrowCollectionSelectViewModel;
//# sourceMappingURL=MotorcycleArrowCollectionSelectViewModel.js.map
