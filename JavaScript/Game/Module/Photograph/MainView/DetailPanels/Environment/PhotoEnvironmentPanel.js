"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoEnvironmentPanel = void 0;
const UE = require("ue");
PhotoAtmosphereAll_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoAtmosphereAll");
PhotoWeatherById_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoWeatherById");
PhotoWindDirectionAll_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoWindDirectionAll");
WeatherById_1 = require("../../../../../../Core/Define/ConfigQuery/WeatherById");
WeatherLibById_1 = require("../../../../../../Core/Define/ConfigQuery/WeatherLibById");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
PhotographController_1 = require("../../../PhotographController");
PhotoDetailPanelBase_1 = require("../PhotoDetailPanelBase");
PhotoSubTabPanel_1 = require("../Setting/PhotoSubTabPanel");
PhotoAtmosphereItem_1 = require("./PhotoAtmosphereItem");
PhotoEnvStrengthItem_1 = require("./PhotoEnvStrengthItem");
PhotoTimeSetItem_1 = require("./PhotoTimeSetItem");
PhotoWeatherData_1 = require("./PhotoWeatherData");
PhotoWeatherItem_1 = require("./PhotoWeatherItem");
PhotoWindItem_1 = require("./PhotoWindItem");
class PhotoEnvironmentPanel extends PhotoDetailPanelBase_1.PhotoDetailPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ePM = void 0;
        this.KPM = void 0;
        this.QPM = void 0;
        this.XPM = void 0;
        this.YPM = void 0;
        this.zPM = void 0;
        this.JPM = void 0;
        this.ZPM = [];
        this.ebM = [];
        this.tbM = [];
        this.lBv = !1;
        this.fUf = () =>
        {
            this.lBv && (this.lBv = !1; this.GetScrollViewWithScrollbar(1)?.ScrollToEnd())
        };
        this.ibM = t =>
        {
            t < 0 || t >= this.ZPM.length || (this.KPM?.SelectGridProxy(t); t = this.ZPM[t]; this.ViewModel.CurrentWeatherId = t.WeatherId; this.obM()?.SelectWeather(t.WeatherId, t.IsDefault))
        };
        this.rbM = t =>
        {
            var e, i;
            t < 0 || t >= this.ebM.length || (this.QPM?.SelectGridProxy(t); e = (t = this.ebM[t]).IsDefault; this.GetItem(5)?.SetUIActive(!e); i = this.obM()?.SelectWind(t.Id, t.Direction, t.DefaultStrength, e) ?? t.DefaultStrength; this.ViewModel.CurrentWindId = t.Id; this.ViewModel.CurrentWindStrength = e ? 0 : Math.trunc(i), e) || (this.zPM?.SetStrength(i, t.DefaultStrength); this.lBv = !0)
        };
        this.nbM = t =>
        {
            this.obM()?.SetWindStrength(Math.trunc(t));
            this.ViewModel.CurrentWindStrength = Math.trunc(t)
        };
        this.sbM = t =>
        {
            this.obM()?.SetAtmosphereStrength(Math.trunc(t));
            this.ViewModel.CurrentAtmosphereStrength = Math.trunc(t)
        };
        this.abM = t =>
        {
            var e, i;
            t < 0 || t >= this.tbM.length || (this.XPM?.SelectGridProxy(t); e = (t = this.tbM[t]).IsDefault; this.GetItem(15)?.SetUIActive(e); this.GetItem(14)?.SetUIActive(!e); i = this.obM()?.SelectAtmosphere(t.Id, t.EffectType, t.DefaultStrength, e) ?? t.DefaultStrength; this.ViewModel.CurrentAtmosphereId = t.Id; this.ViewModel.CurrentAtmosphereStrength = e ? 0 : Math.trunc(i), e) || this.JPM?.SetStrength(i, t.DefaultStrength)
        };
        this.hbM = () =>
        {
            var t = new PhotoWeatherItem_1.PhotoWeatherItem;
            return t.OnWeatherClick = this.ibM, t
        };
        this.lbM = () =>
        {
            var t = new PhotoWindItem_1.PhotoWindItem;
            return t.OnWindClick = this.rbM, t
        };
        this._bM = () =>
        {
            var t = new PhotoAtmosphereItem_1.PhotoAtmosphereItem;
            return t.OnAtmosphereClick = this.abM, t
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIGridLayout], [4, UE.UIGridLayout], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UILoopScrollViewComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIItem], [13, UE.UIText], [14, UE.UIItem], [15, UE.UIItem]]
    }
    get TabLockPanelIndex()
    {
        return 10
    }
    get SubTabLockPanelIndex()
    {
        return 12
    }
    async OnBeforeStartAsync()
    {
        this.ePM = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.ePM.OnSubTabClick = t =>
        {
            this.pPM(t)
        };
        this.KPM = new GenericLayout_1.GenericLayout(this.GetGridLayout(3); this.hbM);
        this.QPM = new GenericLayout_1.GenericLayout(this.GetGridLayout(4); this.lbM);
        this.XPM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(7); this.GetItem(8).GetOwner(); this._bM);
        this.YPM = new PhotoTimeSetItem_1.PhotoTimeSetItem;
        this.zPM = new PhotoEnvStrengthItem_1.PhotoEnvStrengthItem;
        this.JPM = new PhotoEnvStrengthItem_1.PhotoEnvStrengthItem;
        this.zPM.OnStrengthChanged = this.nbM;
        this.JPM.OnStrengthChanged = this.sbM, await Promise.all([this.ePM.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.YPM.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.zPM.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.JPM.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())]);
        this.GetScrollViewWithScrollbar(1)?.OnLateUpdate.Bind(this.fUf), await this.vPM()
    }
    RefreshDetail()
    {
        this.YPM?.Refresh()
    }
    OnBeforeDestroy()
    {
        this.GetScrollViewWithScrollbar(1)?.OnLateUpdate.Unbind(), super.OnBeforeDestroy()
    }
    async vPM()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(4);
        if (e)
            for (const h of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(h);
                i && t.push(i)
            }
        await this.ePM.RefreshByDataAsync(t, !0), 0 < t.length && this.pPM(t[0], !1)
    }
    ubM(t)
    {
        t = 1 === t;
        this.GetScrollViewWithScrollbar(1)?.RootUIComp.SetUIActive(t);
        this.GetItem(6)?.SetUIActive(!t), t ? (this.cbM(); this.dbM()) : this.mbM()
    }
    async cbM()
    {
        0 === this.ZPM.length && (this.ZPM = this.gbM()), await this.KPM.RefreshByDataAsync(this.ZPM, !0);
        this.fbM()
    }
    fbM()
    {
        if (0 !== this.ZPM.length)
        {
            const e = this.obM()?.GetCurrentWeatherId() ?? 0;
            let t = 0 < e ? this.ZPM.findIndex(t => t.WeatherId === e) : -1;
            t < 0 && (t = this.ZPM.findIndex(t => t.IsDefault));
            this.KPM?.SelectGridProxy(0 <= t ? t : 0)
        }
    }
    gbM()
    {
        var t = [new PhotoWeatherData_1.PhotoWeatherData];
        e = ModelManager_1.ModelManager.AreaModel.AreaInfo;
        if (e)
        {
            e = WeatherLibById_1.configWeatherLibById.GetConfig(e.WeatherGroupId);
            if (e)
                for (const h of e.PhotoWeather)
                {
                    var i = WeatherById_1.configWeatherById.GetConfig(h);
                    i && (i = PhotoWeatherById_1.configPhotoWeatherById.GetConfig(i.PhotoWeatherType)) && t.push(new PhotoWeatherData_1.PhotoWeatherData(h, i))
                }
        }
        return t
    }
    async dbM()
    {
        this.ebM = [...PhotoWindDirectionAll_1.configPhotoWindDirectionAll.GetConfigList() ?? []];
        this.ebM.sort((t, e) => t.Id - e.Id), await this.QPM.RefreshByDataAsync(this.ebM, !0);
        this.CbM()
    }
    CbM()
    {
        if (0 !== this.ebM.length)
        {
            const e = this.obM()?.GetCurrentWindId() ?? 0;
            let t = 0 < e ? this.ebM.findIndex(t => t.Id === e) : -1;
            t < 0 && (t = this.ebM.findIndex(t => t.IsDefault));
            this.rbM(0 <= t ? t : 0)
        }
    }
    obM()
    {
        return PhotographController_1.PhotographController.GetPhotoCameraComponent(8)
    }
    async mbM()
    {
        this.tbM = [...PhotoAtmosphereAll_1.configPhotoAtmosphereAll.GetConfigList() ?? []];
        this.tbM.sort((t, e) => t.Id - e.Id), await this.XPM.RefreshByDataAsync(this.tbM, !1, !0);
        this.pbM()
    }
    pbM()
    {
        if (0 !== this.tbM.length)
        {
            const e = this.obM()?.GetCurrentAtmosphereId() ?? 0;
            let t = 0 < e ? this.tbM.findIndex(t => t.Id === e) : -1;
            t < 0 && (t = this.tbM.findIndex(t => t.IsDefault));
            this.abM(0 <= t ? t : 0)
        }
    }
    pPM(t; e = !0)
    {
        this.ePM?.SelectByKey(t.Id);
        this.SetSubTabId(t.Id, e);
        this.ubM(t.Type)
    }
}
exports.PhotoEnvironmentPanel = PhotoEnvironmentPanel;
//# sourceMappingURL=PhotoEnvironmentPanel.js.map
