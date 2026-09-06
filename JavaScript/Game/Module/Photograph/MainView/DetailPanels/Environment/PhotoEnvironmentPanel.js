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
WeatherController_1 = require("../../../../Weather/WeatherController");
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
        this.EzS = void 0;
        this.fJS = void 0;
        this.CJS = void 0;
        this.pJS = void 0;
        this.vJS = void 0;
        this.yJS = void 0;
        this.SJS = void 0;
        this.MJS = [];
        this.EJS = [];
        this.IJS = [];
        this.lBv = !1;
        this.fUf = () =>
        {
            this.lBv && (this.lBv = !1; this.GetScrollViewWithScrollbar(1)?.ScrollToEnd())
        };
        this.TJS = t =>
        {
            t < 0 || t >= this.MJS.length || (this.fJS?.SelectGridProxy(t); t = this.MJS[t]; this.ViewModel.CurrentWeatherId = t.WeatherId, t.IsDefault ? WeatherController_1.WeatherController.ExitWeatherPreview() : (WeatherController_1.WeatherController.IsWeatherPreviewing || WeatherController_1.WeatherController.EnterWeatherPreview(), WeatherController_1.WeatherController.ChangeCurrentWeather(t.WeatherId, 1)))
        };
        this.RJS = t =>
        {
            var e, i;
            t < 0 || t >= this.EJS.length || (this.CJS?.SelectGridProxy(t); e = (t = this.EJS[t]).IsDefault; this.GetItem(5)?.SetUIActive(!e); i = this.wJS()?.SelectWind(t.Id, t.Direction, t.DefaultStrength, e) ?? t.DefaultStrength; this.ViewModel.CurrentWindId = t.Id; this.ViewModel.CurrentWindStrength = e ? 0 : Math.trunc(i), e) || (this.yJS?.SetStrength(i, t.DefaultStrength); this.lBv = !0)
        };
        this.LJS = t =>
        {
            this.wJS()?.SetWindStrength(Math.trunc(t));
            this.ViewModel.CurrentWindStrength = Math.trunc(t)
        };
        this.PJS = t =>
        {
            this.wJS()?.SetAtmosphereStrength(Math.trunc(t));
            this.ViewModel.CurrentAtmosphereStrength = Math.trunc(t)
        };
        this.bJS = t =>
        {
            var e, i;
            t < 0 || t >= this.IJS.length || (this.pJS?.SelectGridProxy(t); e = (t = this.IJS[t]).IsDefault; this.GetItem(15)?.SetUIActive(e); this.GetItem(14)?.SetUIActive(!e); i = this.wJS()?.SelectAtmosphere(t.Id, t.EffectType, t.DefaultStrength, e) ?? t.DefaultStrength; this.ViewModel.CurrentAtmosphereId = t.Id; this.ViewModel.CurrentAtmosphereStrength = e ? 0 : Math.trunc(i), e) || this.SJS?.SetStrength(i, t.DefaultStrength)
        };
        this.DJS = () =>
        {
            var t = new PhotoWeatherItem_1.PhotoWeatherItem;
            return t.OnWeatherClick = this.TJS, t
        };
        this.AJS = () =>
        {
            var t = new PhotoWindItem_1.PhotoWindItem;
            return t.OnWindClick = this.RJS, t
        };
        this.UJS = () =>
        {
            var t = new PhotoAtmosphereItem_1.PhotoAtmosphereItem;
            return t.OnAtmosphereClick = this.bJS, t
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
        this.EzS = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.EzS.OnSubTabClick = t =>
        {
            this.NzS(t)
        };
        this.fJS = new GenericLayout_1.GenericLayout(this.GetGridLayout(3); this.DJS);
        this.CJS = new GenericLayout_1.GenericLayout(this.GetGridLayout(4); this.AJS);
        this.pJS = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(7); this.GetItem(8).GetOwner(); this.UJS);
        this.vJS = new PhotoTimeSetItem_1.PhotoTimeSetItem;
        this.yJS = new PhotoEnvStrengthItem_1.PhotoEnvStrengthItem;
        this.SJS = new PhotoEnvStrengthItem_1.PhotoEnvStrengthItem;
        this.yJS.OnStrengthChanged = this.LJS;
        this.SJS.OnStrengthChanged = this.PJS, await Promise.all([this.EzS.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.vJS.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.yJS.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.SJS.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())]);
        this.GetScrollViewWithScrollbar(1)?.OnLateUpdate.Bind(this.fUf), await this.VzS()
    }
    RefreshDetail()
    {
        this.vJS?.Refresh()
    }
    OnBeforeDestroy()
    {
        this.GetScrollViewWithScrollbar(1)?.OnLateUpdate.Unbind(), super.OnBeforeDestroy()
    }
    async VzS()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(4);
        if (e)
            for (const h of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(h);
                i && t.push(i)
            }
        await this.EzS.RefreshByDataAsync(t, !0), 0 < t.length && this.NzS(t[0], !1)
    }
    BJS(t)
    {
        t = 1 === t;
        this.GetScrollViewWithScrollbar(1)?.RootUIComp.SetUIActive(t);
        this.GetItem(6)?.SetUIActive(!t), t ? (this.xJS(); this.kJS()) : this.GJS()
    }
    async xJS()
    {
        0 === this.MJS.length && (this.MJS = this.OJS()), await this.fJS.RefreshByDataAsync(this.MJS, !0);
        this.qJS()
    }
    qJS()
    {
        if (0 !== this.MJS.length)
        {
            const e = WeatherController_1.WeatherController.IsWeatherPreviewing ? ModelManager_1.ModelManager.WeatherModel.CurrentWeatherId : 0;
            let t = 0 < e ? this.MJS.findIndex(t => t.WeatherId === e) : -1;
            t < 0 && (t = this.MJS.findIndex(t => t.IsDefault));
            this.fJS?.SelectGridProxy(0 <= t ? t : 0)
        }
    }
    OJS()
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
    async kJS()
    {
        this.EJS = [...PhotoWindDirectionAll_1.configPhotoWindDirectionAll.GetConfigList() ?? []];
        this.EJS.sort((t, e) => t.Id - e.Id), await this.CJS.RefreshByDataAsync(this.EJS, !0);
        this.FJS()
    }
    FJS()
    {
        if (0 !== this.EJS.length)
        {
            const e = this.wJS()?.GetCurrentWindId() ?? 0;
            let t = 0 < e ? this.EJS.findIndex(t => t.Id === e) : -1;
            t < 0 && (t = this.EJS.findIndex(t => t.IsDefault));
            this.RJS(0 <= t ? t : 0)
        }
    }
    wJS()
    {
        return PhotographController_1.PhotographController.GetPhotoCameraComponent(8)
    }
    async GJS()
    {
        this.IJS = [...PhotoAtmosphereAll_1.configPhotoAtmosphereAll.GetConfigList() ?? []];
        this.IJS.sort((t, e) => t.Id - e.Id), await this.pJS.RefreshByDataAsync(this.IJS, !1, !0);
        this.NJS()
    }
    NJS()
    {
        if (0 !== this.IJS.length)
        {
            const e = this.wJS()?.GetCurrentAtmosphereId() ?? 0;
            let t = 0 < e ? this.IJS.findIndex(t => t.Id === e) : -1;
            t < 0 && (t = this.IJS.findIndex(t => t.IsDefault));
            this.bJS(0 <= t ? t : 0)
        }
    }
    NzS(t; e = !0)
    {
        this.EzS?.SelectByKey(t.Id);
        this.SetSubTabId(t.Id, e);
        this.BJS(t.Type)
    }
}
exports.PhotoEnvironmentPanel = PhotoEnvironmentPanel;
//# sourceMappingURL=PhotoEnvironmentPanel.js.map
