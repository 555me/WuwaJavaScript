"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSettingPanel = void 0;
const UE = require("ue");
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
        this.vZS = (t, e, i) =>
        {
            for (const a of t)
            {
                var s = this.fQi(a);
                s && (s.SetActive(!0); s.SetLock(!1))
            }
            for (const o of e)
            {
                var r = this.fQi(o);
                if (r) switch (i)
                {
                    case 1:
                        r.SetActive(!1);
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
            return t.OnTemplateClick = this.MZS, t
        };
        this.NzS = t =>
        {
            this.eJS?.SelectByKey(t.Id);
            this.SetSubTabId(t.Id, !0);
            this.qzS(t.Type)
        };
        this.MZS = t =>
        {
            this.CZS?.SelectGridProxy(t);
            t = this.pZS[t];
            this.ViewModel.CurrentTemplateId = t.Id, t.IsDefault ? this.vgM(t) : this.ygM(t)
        };
        this.SgM = () =>
        {
            var t = this.MgM();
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
        this.ViewModel.OnCameraReset.add(this.SgM)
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
        await this.eJS.RefreshByDataAsync(t, !0), t.length <= 0 || (this.eJS.SelectByKey((e = t[0]).Id); this.SetSubTabId(e.Id), await this.qzS(e.Type))
    }
    async qzS(t)
    {
        t = 1 === t;
        this.GetItem(3)?.SetUIActive(t);
        this.GetLoopScrollViewComponent(1)?.RootUIComp.SetUIActive(!t), t ? await this.EZS() : await this.IZS()
    }
    async EZS()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        if (t)
        {
            const a = this.GetItem(9);
            o = this.GetItem(4);
            h = this.GetItem(5);
            n = this.GetItem(6);
            var e = [...t.PhotoSetupList];
            t = e.filter(t => !this.gZS.has(t));
            for (const l of this.fZS) this.gZS.get(l)?.SetUiActive(!1);
            this.fZS.clear();
            this.kKi.clear(), 0 < t.length && (o.SetUIActive(!0); h.SetUIActive(!0); n.SetUIActive(!0), await Promise.all(t.map(async t => this.Rx0(t, a, o, h, n))); o.SetUIActive(!1); h.SetUIActive(!1); n.SetUIActive(!1));
            for (let t = 0; t < e.length; t++)
            {
                var i = e[t];
                s = this.gZS.get(i);
                r = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(i);
                s && r && (s.InitializeById(i); s.SetUiActive(!0); this.TZS(s, t); this.fZS.add(i); this.kKi.set(r.ValueType, s))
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
    async Rx0(e, i, s, r, a)
    {
        var o = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(e);
        if (o)
        {
            let t;
            switch (o.Type)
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
                    n = LguiUtil_1.LguiUtil.DuplicateActor(a.GetOwner(), i);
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
        t && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTemplateListByGroupId(t.PhotoTemplateGroupId); this.pZS.length = 0, t && this.pZS.push(...t), await this.CZS.RefreshByDataAsync(this.pZS, !1, !0), 0 < this.pZS.length) && this.CZS.GetSelectedGridIndex() < 0 && this.EgM()
    }
    EgM()
    {
        if (this.CZS && 0 !== this.pZS.length)
        {
            const e = this.MgM()?.TemplateId ?? 0;
            var t = this.pZS.findIndex(t => t.Id === e);
            t < 0 ? this.yZS() : (this.CZS.SelectGridProxy(t); this.ViewModel.CurrentTemplateId = this.pZS[t].Id)
        }
        else this.ViewModel.CurrentTemplateId = 1
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ViewModel.OnModeChanged.delete(this.E_y);
        this.ViewModel.OnCameraReset.delete(this.SgM);
        this.wZS()
    }
    ygM(t)
    {
        var e, i;
        t.DAPath && (e = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()) && ((i = this.IgM()) && (i.HasDefaultState || i.CaptureDefaultState(); i.TemplateId = t.Id; i.TemplateDaPath = t.DAPath), e.ApplyTemplate(t.DAPath))
    }
    vgM(t)
    {
        var e;
        i = this.MgM();
        i && i.HasDefaultState && (e = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()) && (e.ApplyDefaultTemplate(i.DefaultLens), ControllerHolder_1.ControllerHolder.PhotographController.RestoreDepthOfField(i.DefaultDofMap); i.TemplateId = t.Id; i.TemplateDaPath = "", i.ClearDefaultState())
    }
    MgM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.ViewModel.CurrentMode);
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetSessionSnapshot(t)?.Template
    }
    IgM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.ViewModel.CurrentMode);
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetOrCreateSessionSnapshot(t).Template
    }
}
exports.PhotoSettingPanel = PhotoSettingPanel;
//# sourceMappingURL=PhotoSettingPanel.js.map
