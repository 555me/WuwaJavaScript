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
        this.QmM = void 0;
        this.NgM = void 0;
        this.VgM = void 0;
        this.HgM = void 0;
        this.jgM = void 0;
        this.$gM = void 0;
        this.WgM = void 0;
        this.KgM = [];
        this.QgM = [];
        this.XgM = [];
        this.lBv = !1;
        this.fUf = () =>
        {
            this.lBv && (this.lBv = !1; this.GetScrollViewWithScrollbar(1)?.ScrollToEnd())
        };
        this.YgM = t =>
        {
            t < 0 || t >= this.KgM.length || (this.NgM?.SelectGridProxy(t); t = this.KgM[t]; this.ViewModel.CurrentWeatherId = t.WeatherId; this.JgM()?.SelectWeather(t.WeatherId, t.IsDefault))
        };
        this.zgM = t =>
        {
            var e, i;
            t < 0 || t >= this.QgM.length || (this.VgM?.SelectGridProxy(t); e = (t = this.QgM[t]).IsDefault; this.GetItem(5)?.SetUIActive(!e); i = this.JgM()?.SelectWind(t.Id, t.Direction, t.DefaultStrength, e) ?? t.DefaultStrength; this.ViewModel.CurrentWindId = t.Id; this.ViewModel.CurrentWindStrength = e ? 0 : Math.trunc(i), e) || (this.$gM?.SetStrength(i, t.DefaultStrength); this.lBv = !0)
        };
        this.ZgM = t =>
        {
            this.JgM()?.SetWindStrength(Math.trunc(t));
            this.ViewModel.CurrentWindStrength = Math.trunc(t)
        };
        this.efM = t =>
        {
            this.JgM()?.SetAtmosphereStrength(Math.trunc(t));
            this.ViewModel.CurrentAtmosphereStrength = Math.trunc(t)
        };
        this.tfM = t =>
        {
            var e, i;
            t < 0 || t >= this.XgM.length || (this.HgM?.SelectGridProxy(t); e = (t = this.XgM[t]).IsDefault; this.GetItem(15)?.SetUIActive(e); this.GetItem(14)?.SetUIActive(!e); i = this.JgM()?.SelectAtmosphere(t.Id, t.EffectType, t.DefaultStrength, e) ?? t.DefaultStrength; this.ViewModel.CurrentAtmosphereId = t.Id; this.ViewModel.CurrentAtmosphereStrength = e ? 0 : Math.trunc(i), e) || this.WgM?.SetStrength(i, t.DefaultStrength)
        };
        this.ifM = () =>
        {
            var t = new PhotoWeatherItem_1.PhotoWeatherItem;
            return t.OnWeatherClick = this.YgM, t
        };
        this.rfM = () =>
        {
            var t = new PhotoWindItem_1.PhotoWindItem;
            return t.OnWindClick = this.zgM, t
        };
        this.ofM = () =>
        {
            var t = new PhotoAtmosphereItem_1.PhotoAtmosphereItem;
            return t.OnAtmosphereClick = this.tfM, t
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
        this.QmM = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.QmM.OnSubTabClick = t =>
        {
            this.cgM(t)
        };
        this.NgM = new GenericLayout_1.GenericLayout(this.GetGridLayout(3); this.ifM);
        this.VgM = new GenericLayout_1.GenericLayout(this.GetGridLayout(4); this.rfM);
        this.HgM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(7); this.GetItem(8).GetOwner(); this.ofM);
        this.jgM = new PhotoTimeSetItem_1.PhotoTimeSetItem;
        this.$gM = new PhotoEnvStrengthItem_1.PhotoEnvStrengthItem;
        this.WgM = new PhotoEnvStrengthItem_1.PhotoEnvStrengthItem;
        this.$gM.OnStrengthChanged = this.ZgM;
        this.WgM.OnStrengthChanged = this.efM, await Promise.all([this.QmM.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.jgM.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.$gM.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.WgM.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())]);
        this.GetScrollViewWithScrollbar(1)?.OnLateUpdate.Bind(this.fUf), await this.dgM()
    }
    RefreshDetail()
    {
        this.jgM?.Refresh()
    }
    OnBeforeDestroy()
    {
        this.GetScrollViewWithScrollbar(1)?.OnLateUpdate.Unbind(), super.OnBeforeDestroy()
    }
    async dgM()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(4);
        if (e)
            for (const h of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(h);
                i && t.push(i)
            }
        await this.QmM.RefreshByDataAsync(t, !0), 0 < t.length && this.cgM(t[0], !1)
    }
    nfM(t)
    {
        t = 1 === t;
        this.GetScrollViewWithScrollbar(1)?.RootUIComp.SetUIActive(t);
        this.GetItem(6)?.SetUIActive(!t), t ? (this.sfM(); this.afM()) : this.hfM()
    }
    async sfM()
    {
        0 === this.KgM.length && (this.KgM = this.lfM()), await this.NgM.RefreshByDataAsync(this.KgM, !0);
        this._fM()
    }
    _fM()
    {
        if (0 !== this.KgM.length)
        {
            const e = this.JgM()?.GetCurrentWeatherId() ?? 0;
            let t = 0 < e ? this.KgM.findIndex(t => t.WeatherId === e) : -1;
            t < 0 && (t = this.KgM.findIndex(t => t.IsDefault));
            this.NgM?.SelectGridProxy(0 <= t ? t : 0)
        }
    }
    lfM()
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
    async afM()
    {
        this.QgM = [...PhotoWindDirectionAll_1.configPhotoWindDirectionAll.GetConfigList() ?? []];
        this.QgM.sort((t, e) => t.Id - e.Id), await this.VgM.RefreshByDataAsync(this.QgM, !0);
        this.ufM()
    }
    ufM()
    {
        if (0 !== this.QgM.length)
        {
            const e = this.JgM()?.GetCurrentWindId() ?? 0;
            let t = 0 < e ? this.QgM.findIndex(t => t.Id === e) : -1;
            t < 0 && (t = this.QgM.findIndex(t => t.IsDefault));
            this.zgM(0 <= t ? t : 0)
        }
    }
    JgM()
    {
        return PhotographController_1.PhotographController.GetPhotoCameraComponent(8)
    }
    async hfM()
    {
        this.XgM = [...PhotoAtmosphereAll_1.configPhotoAtmosphereAll.GetConfigList() ?? []];
        this.XgM.sort((t, e) => t.Id - e.Id), await this.HgM.RefreshByDataAsync(this.XgM, !1, !0);
        this.cfM()
    }
    cfM()
    {
        if (0 !== this.XgM.length)
        {
            const e = this.JgM()?.GetCurrentAtmosphereId() ?? 0;
            let t = 0 < e ? this.XgM.findIndex(t => t.Id === e) : -1;
            t < 0 && (t = this.XgM.findIndex(t => t.IsDefault));
            this.tfM(0 <= t ? t : 0)
        }
    }
    cgM(t; e = !0)
    {
        this.QmM?.SelectByKey(t.Id);
        this.SetSubTabId(t.Id, e);
        this.nfM(t.Type)
    }
}
exports.PhotoEnvironmentPanel = PhotoEnvironmentPanel;
//# sourceMappingURL=PhotoEnvironmentPanel.js.map
