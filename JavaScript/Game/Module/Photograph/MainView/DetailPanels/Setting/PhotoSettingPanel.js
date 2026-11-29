"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSettingPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
LguiUtil_1 = require("../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
PhotographDropDownSetup_1 = require("../../../View/PhotographDropDownSetup");
PhotoDetailPanelBase_1 = require("../PhotoDetailPanelBase");
PhotoCameraTempItem_1 = require("./PhotoCameraTempItem");
PhotoSliderSetItem_1 = require("./PhotoSliderSetItem");
PhotoSubTabPanel_1 = require("./PhotoSubTabPanel");
PhotoToggleSetItem_1 = require("./PhotoToggleSetItem");
class PhotoSettingPanel extends PhotoDetailPanelBase_1.PhotoDetailPanelBase
{
    constructor()
    {
        super(...arguments);
        this.kKi = new Map;
        this.WbM = new Map;
        this.KbM = new Set;
        this.DPM = void 0;
        this.QbM = void 0;
        this.XbM = [];
        this.YLM = 1;
        this.YbM = (t, e, i) =>
        {
            for (const o of t)
            {
                var s = this.fQi(o);
                s && (s.SetUiActive(!0); s.SetLock(!1))
            }
            for (const a of e)
            {
                var r = this.fQi(a);
                if (r) switch (i)
                {
                    case 1:
                        r.SetUiActive(!1);
                        break;
                    case 2:
                        r.SetLock(!0)
                }
            }
        };
        this.zbM = () =>
        {
            var t;
            this.QbM && 0 !== this.XbM.length && (t = this.XbM.findIndex(t => t.IsDefault); this.QbM.SelectGridProxy(t = 0 <= t ? t : 0); this.ViewModel.CurrentTemplateId = this.XbM[t].Id)
        };
        this.JbM = () =>
        {
            var t = new PhotoCameraTempItem_1.PhotoCameraTempItem;
            return t.OnTemplateClick = this.ZbM;
            t.SetViewModel(this.ViewModel), t
        };
        this.pPM = t =>
        {
            this.DPM?.SelectByKey(t.Id);
            this.YLM = t.Type;
            this.SetSubTabId(t.Id, !0);
            this.fPM(this.YLM)
        };
        this.ZbM = t =>
        {
            this.ViewModel.IsSwitchingMode || (this.QbM?.SelectGridProxy(t); t = this.XbM[t]; this.ViewModel.CurrentTemplateId = t.Id, t.IsDefault ? this.QWM(t) : this.XWM(t))
        };
        this.YWM = () =>
        {
            var t = this.zWM();
            t && (t.ClearDefaultState(); t.TemplateId = 0; t.TemplateDaPath = "");
            this.zbM()
        };
        this._dy = t =>
        {
            this.QbM?.ClearSelectInfo();
            this.eDM();
            this.tDM()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [6, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText]]
    }
    get TabLockPanelIndex()
    {
        return 7
    }
    get SubTabLockPanelIndex()
    {
        return 10
    }
    async OnBeforeStartAsync()
    {
        this.QbM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.JbM);
        this.DPM = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.DPM.OnSubTabClick = this.pPM, await this.DPM.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), await this.vPM()
    }
    OnStart()
    {
        this.ViewModel.OnModeChanged.add(this._dy);
        this.ViewModel.OnCameraReset.add(this.YWM)
    }
    async vPM()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(1);
        if (e)
            for (const s of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(s);
                i && t.push(i)
            }
        await this.DPM.RefreshByDataAsync(t, !0), t.length <= 0 || (this.DPM.SelectByKey((e = t[0]).Id); this.YLM = e.Type; this.SetSubTabId(e.Id), await this.fPM(this.YLM))
    }
    async fPM(t)
    {
        this.YLM = t;
        this.RefreshContentVisible();
        1 === t ? await this.eDM() : await this.tDM()
    }
    RefreshContentVisible()
    {
        var t = 1 === this.YLM;
        this.GetItem(3)?.SetUIActive(t);
        this.GetLoopScrollViewComponent(1)?.RootUIComp.SetUIActive(!t && !this.IsCurrentSubTabBanned)
    }
    async eDM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        if (t)
        {
            const _ = this.GetItem(9);
            f = this.GetItem(4);
            g = this.GetItem(5);
            p = this.GetItem(6);
            var e = 8 === Info_1.Info.PlatformType;
            i = 9 === Info_1.Info.PlatformType;
            s = [];
            r = [];
            for (const u of t.PhotoSetupList)
            {
                var o = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(u);
                e && o && !o.IsShowInPS5 || i && o && !o.IsShowInXbox || (s.push(u); this.WbM.has(u)) || r.push(u)
            }
            for (const c of this.KbM)
            {
                var a = this.WbM.get(c);
                a && (a.SetInCurrentMode(!1); a.SetUiActive(!1))
            }
            this.KbM.clear();
            this.kKi.clear(), 0 < r.length && (f.SetUIActive(!0); g.SetUIActive(!0); p.SetUIActive(!0), await Promise.all(r.map(async t => this.Rx0(t, _, f, g, p))); f.SetUIActive(!1); g.SetUIActive(!1); p.SetUIActive(!1));
            for (let t = 0; t < s.length; t++)
            {
                var h = s[t];
                n = this.WbM.get(h);
                l = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(h);
                n && l && (n.InitializeById(h); n.SetInCurrentMode(!0); n.SetUiActive(!0); this.iDM(n, t); this.KbM.add(h); this.kKi.set(l.ValueType, n))
            }
            this.SOM();
            this.rDM()
        }
    }
    SOM()
    {
        for (const e of this.kKi.values()) e.SetSubItem(!1);
        for (const i of this.KbM)
        {
            var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(i);
            if (t)
                for (const s of t.SubOptions.values())
                    for (const r of s.ArrayInt) this.fQi(r)?.SetSubItem(!0)
        }
    }
    iDM(t, e)
    {
        (t.GetOriginalItem() ?? t.GetRootItem())?.SetHierarchyIndex(e)
    }
    rDM()
    {
        for (const t of this.kKi.values()) t instanceof PhotoToggleSetItem_1.PhotoToggleSetItem && t.RefreshSubOption()
    }
    fQi(t)
    {
        return this.kKi.get(t)
    }
    async Rx0(e, i, s, r, o)
    {
        var a = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(e);
        if (a)
        {
            let t;
            switch (a.Type)
            {
                case 1:
                    var h = LguiUtil_1.LguiUtil.DuplicateActor(s.GetOwner(), i);
                    await (t = new PhotoSliderSetItem_1.PhotoSliderSetItem).CreateThenShowByActorAsync(h);
                    break;
                case 0:
                    var h = LguiUtil_1.LguiUtil.DuplicateActor(r.GetOwner(), i);
                    n = new PhotoToggleSetItem_1.PhotoToggleSetItem;
                    n.BindRefreshSubOptions(this.YbM), await (t = n).CreateThenShowByActorAsync(h);
                    break;
                case 2:
                    n = LguiUtil_1.LguiUtil.DuplicateActor(o.GetOwner(), i);
                    await (t = new PhotographDropDownSetup_1.PhotographDropDownSetup).CreateThenShowByActorAsync(n)
            }
            t && this.WbM.set(e, t)
        }
    }
    oDM()
    {
        for (const t of this.WbM.values()) t.Destroy();
        this.WbM.clear();
        this.kKi.clear();
        this.KbM.clear()
    }
    async tDM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        t && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTemplateListByGroupId(t.PhotoTemplateGroupId); this.XbM.length = 0, t && this.XbM.push(...t), await this.QbM.RefreshByDataAsync(this.XbM, !1, !0), 0 < this.XbM.length) && this.QbM.GetSelectedGridIndex() < 0 && this.JWM()
    }
    JWM()
    {
        if (this.QbM && 0 !== this.XbM.length)
        {
            const e = this.zWM()?.TemplateId ?? 0;
            var t = this.XbM.findIndex(t => t.Id === e);
            t < 0 ? this.zbM() : (this.QbM.SelectGridProxy(t); this.ViewModel.CurrentTemplateId = this.XbM[t].Id)
        }
        else this.ViewModel.CurrentTemplateId = 1
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ViewModel.OnModeChanged.delete(this._dy);
        this.ViewModel.OnCameraReset.delete(this.YWM);
        this.oDM()
    }
    XWM(t)
    {
        var e, i;
        t.DAPath && (e = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()) && ((i = this.ZWM()) && (i.HasDefaultState || i.CaptureDefaultState(); i.TemplateId = t.Id; i.TemplateDaPath = t.DAPath), e.ApplyTemplate(t.DAPath))
    }
    QWM(t)
    {
        var e;
        i = this.zWM();
        i && i.HasDefaultState && (e = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()) && (e.ApplyDefaultTemplate(i.DefaultLens), ControllerHolder_1.ControllerHolder.PhotographController.RestoreDepthOfField(i.DefaultDofMap); i.TemplateId = t.Id; i.TemplateDaPath = "", i.ClearDefaultState())
    }
    zWM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.ViewModel.CurrentMode);
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetSessionSnapshot(t)?.Template
    }
    ZWM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.ViewModel.CurrentMode);
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetOrCreateSessionSnapshot(t).Template
    }
}
exports.PhotoSettingPanel = PhotoSettingPanel;
//# sourceMappingURL=PhotoSettingPanel.js.map
