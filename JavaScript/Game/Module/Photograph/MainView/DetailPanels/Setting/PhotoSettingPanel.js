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
        this.gZS = new Map;
        this.fZS = new Set;
        this.eJS = void 0;
        this.CZS = void 0;
        this.pZS = [];
        this.vzS = 1;
        this.vZS = (t, e, i) =>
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
        this.yZS = () =>
        {
            var t;
            this.CZS && 0 !== this.pZS.length && (t = this.pZS.findIndex(t => t.IsDefault); this.CZS.SelectGridProxy(t = 0 <= t ? t : 0); this.ViewModel.CurrentTemplateId = this.pZS[t].Id)
        };
        this.SZS = () =>
        {
            var t = new PhotoCameraTempItem_1.PhotoCameraTempItem;
            return t.OnTemplateClick = this.MZS;
            t.SetViewModel(this.ViewModel), t
        };
        this.NzS = t =>
        {
            this.eJS?.SelectByKey(t.Id);
            this.vzS = t.Type;
            this.SetSubTabId(t.Id, !0);
            this.qzS(this.vzS)
        };
        this.MZS = t =>
        {
            this.ViewModel.IsSwitchingMode || (this.CZS?.SelectGridProxy(t); t = this.pZS[t]; this.ViewModel.CurrentTemplateId = t.Id, t.IsDefault ? this.bCM(t) : this.DCM(t))
        };
        this.ACM = () =>
        {
            var t = this.UCM();
            t && (t.ClearDefaultState(); t.TemplateId = 0; t.TemplateDaPath = "");
            this.yZS()
        };
        this.E_y = t =>
        {
            this.CZS?.ClearSelectInfo();
            this.EZS();
            this.IZS()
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
        this.CZS = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.SZS);
        this.eJS = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.eJS.OnSubTabClick = this.NzS, await this.eJS.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), await this.VzS()
    }
    OnStart()
    {
        this.ViewModel.OnModeChanged.add(this.E_y);
        this.ViewModel.OnCameraReset.add(this.ACM)
    }
    async VzS()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(1);
        if (e)
            for (const s of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(s);
                i && t.push(i)
            }
        await this.eJS.RefreshByDataAsync(t, !0), t.length <= 0 || (this.eJS.SelectByKey((e = t[0]).Id); this.vzS = e.Type; this.SetSubTabId(e.Id), await this.qzS(this.vzS))
    }
    async qzS(t)
    {
        this.vzS = t;
        this.RefreshContentVisible();
        1 === t ? await this.EZS() : await this.IZS()
    }
    RefreshContentVisible()
    {
        var t = 1 === this.vzS;
        this.GetItem(3)?.SetUIActive(t);
        this.GetLoopScrollViewComponent(1)?.RootUIComp.SetUIActive(!t && !this.IsCurrentSubTabBanned)
    }
    async EZS()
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
                e && o && !o.IsShowInPS5 || i && o && !o.IsShowInXbox || (s.push(u); this.gZS.has(u)) || r.push(u)
            }
            for (const c of this.fZS)
            {
                var a = this.gZS.get(c);
                a && (a.SetInCurrentMode(!1); a.SetUiActive(!1))
            }
            this.fZS.clear();
            this.kKi.clear(), 0 < r.length && (f.SetUIActive(!0); g.SetUIActive(!0); p.SetUIActive(!0), await Promise.all(r.map(async t => this.Rx0(t, _, f, g, p))); f.SetUIActive(!1); g.SetUIActive(!1); p.SetUIActive(!1));
            for (let t = 0; t < s.length; t++)
            {
                var h = s[t];
                n = this.gZS.get(h);
                l = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(h);
                n && l && (n.InitializeById(h); n.SetInCurrentMode(!0); n.SetUiActive(!0); this.TZS(n, t); this.fZS.add(h); this.kKi.set(l.ValueType, n))
            }
            this.XaM();
            this.RZS()
        }
    }
    XaM()
    {
        for (const e of this.kKi.values()) e.SetSubItem(!1);
        for (const i of this.fZS)
        {
            var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(i);
            if (t)
                for (const s of t.SubOptions.values())
                    for (const r of s.ArrayInt) this.fQi(r)?.SetSubItem(!0)
        }
    }
    TZS(t, e)
    {
        (t.GetOriginalItem() ?? t.GetRootItem())?.SetHierarchyIndex(e)
    }
    RZS()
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
                    n.BindRefreshSubOptions(this.vZS), await (t = n).CreateThenShowByActorAsync(h);
                    break;
                case 2:
                    n = LguiUtil_1.LguiUtil.DuplicateActor(o.GetOwner(), i);
                    await (t = new PhotographDropDownSetup_1.PhotographDropDownSetup).CreateThenShowByActorAsync(n)
            }
            t && this.gZS.set(e, t)
        }
    }
    wZS()
    {
        for (const t of this.gZS.values()) t.Destroy();
        this.gZS.clear();
        this.kKi.clear();
        this.fZS.clear()
    }
    async IZS()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        t && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTemplateListByGroupId(t.PhotoTemplateGroupId); this.pZS.length = 0, t && this.pZS.push(...t), await this.CZS.RefreshByDataAsync(this.pZS, !1, !0), 0 < this.pZS.length) && this.CZS.GetSelectedGridIndex() < 0 && this.BCM()
    }
    BCM()
    {
        if (this.CZS && 0 !== this.pZS.length)
        {
            const e = this.UCM()?.TemplateId ?? 0;
            var t = this.pZS.findIndex(t => t.Id === e);
            t < 0 ? this.yZS() : (this.CZS.SelectGridProxy(t); this.ViewModel.CurrentTemplateId = this.pZS[t].Id)
        }
        else this.ViewModel.CurrentTemplateId = 1
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ViewModel.OnModeChanged.delete(this.E_y);
        this.ViewModel.OnCameraReset.delete(this.ACM);
        this.wZS()
    }
    DCM(t)
    {
        var e, i;
        t.DAPath && (e = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()) && ((i = this.xCM()) && (i.HasDefaultState || i.CaptureDefaultState(); i.TemplateId = t.Id; i.TemplateDaPath = t.DAPath), e.ApplyTemplate(t.DAPath))
    }
    bCM(t)
    {
        var e;
        i = this.UCM();
        i && i.HasDefaultState && (e = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()) && (e.ApplyDefaultTemplate(i.DefaultLens), ControllerHolder_1.ControllerHolder.PhotographController.RestoreDepthOfField(i.DefaultDofMap); i.TemplateId = t.Id; i.TemplateDaPath = "", i.ClearDefaultState())
    }
    UCM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.ViewModel.CurrentMode);
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetSessionSnapshot(t)?.Template
    }
    xCM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.ViewModel.CurrentMode);
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetOrCreateSessionSnapshot(t).Template
    }
}
exports.PhotoSettingPanel = PhotoSettingPanel;
//# sourceMappingURL=PhotoSettingPanel.js.map
