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
        this.FfM = new Map;
        this.NfM = new Set;
        this.TgM = void 0;
        this.VfM = void 0;
        this.HfM = [];
        this.jmM = 1;
        this.jfM = (t, e, i) =>
        {
            for (const h of t)
            {
                var s = this.fQi(h);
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
        this.$fM = () =>
        {
            var t;
            this.VfM && 0 !== this.HfM.length && (t = this.HfM.findIndex(t => t.IsDefault); this.VfM.SelectGridProxy(t = 0 <= t ? t : 0); this.ViewModel.CurrentTemplateId = this.HfM[t].Id)
        };
        this.WfM = () =>
        {
            var t = new PhotoCameraTempItem_1.PhotoCameraTempItem;
            return t.OnTemplateClick = this.KfM;
            t.SetViewModel(this.ViewModel), t
        };
        this.cgM = t =>
        {
            this.TgM?.SelectByKey(t.Id);
            this.jmM = t.Type;
            this.SetSubTabId(t.Id, !0);
            this._gM(this.jmM)
        };
        this.KfM = t =>
        {
            this.ViewModel.IsSwitchingMode || (this.VfM?.SelectGridProxy(t); t = this.HfM[t]; this.ViewModel.CurrentTemplateId = t.Id, t.IsDefault ? this.O2M(t) : this.q2M(t))
        };
        this.F2M = () =>
        {
            var t = this.N2M();
            t && (t.ClearDefaultState(); t.TemplateId = 0; t.TemplateDaPath = "");
            this.$fM()
        };
        this._dy = t =>
        {
            this.VfM?.ClearSelectInfo();
            this.QfM();
            this.XfM()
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
        this.VfM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.WfM);
        this.TgM = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.TgM.OnSubTabClick = this.cgM, await this.TgM.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), await this.dgM()
    }
    OnStart()
    {
        this.ViewModel.OnModeChanged.add(this._dy);
        this.ViewModel.OnCameraReset.add(this.F2M)
    }
    async dgM()
    {
        var t = [];
        e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(1);
        if (e)
            for (const s of e.PhotoSubTabList)
            {
                var i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(s);
                i && t.push(i)
            }
        await this.TgM.RefreshByDataAsync(t, !0), t.length <= 0 || (this.TgM.SelectByKey((e = t[0]).Id); this.jmM = e.Type; this.SetSubTabId(e.Id), await this._gM(this.jmM))
    }
    async _gM(t)
    {
        this.jmM = t;
        this.RefreshContentVisible();
        1 === t ? await this.QfM() : await this.XfM()
    }
    RefreshContentVisible()
    {
        var t = 1 === this.jmM;
        this.GetItem(3)?.SetUIActive(t);
        this.GetLoopScrollViewComponent(1)?.RootUIComp.SetUIActive(!t && !this.IsCurrentSubTabBanned)
    }
    async QfM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        if (t)
        {
            const a = this.GetItem(9);
            o = this.GetItem(4);
            n = this.GetItem(5);
            l = this.GetItem(6);
            var e = [...t.PhotoSetupList];
            t = e.filter(t => !this.FfM.has(t));
            for (const _ of this.NfM)
            {
                var i = this.FfM.get(_);
                i && (i.SetInCurrentMode(!1); i.SetUiActive(!1))
            }
            this.NfM.clear();
            this.kKi.clear(), 0 < t.length && (o.SetUIActive(!0); n.SetUIActive(!0); l.SetUIActive(!0), await Promise.all(t.map(async t => this.Rx0(t, a, o, n, l))); o.SetUIActive(!1); n.SetUIActive(!1); l.SetUIActive(!1));
            for (let t = 0; t < e.length; t++)
            {
                var s = e[t];
                r = this.FfM.get(s);
                h = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(s);
                r && h && (r.InitializeById(s); r.SetInCurrentMode(!0); r.SetUiActive(!0); this.YfM(r, t); this.NfM.add(s); this.kKi.set(h.ValueType, r))
            }
            this.fIM();
            this.zfM()
        }
    }
    fIM()
    {
        for (const e of this.kKi.values()) e.SetSubItem(!1);
        for (const i of this.NfM)
        {
            var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(i);
            if (t)
                for (const s of t.SubOptions.values())
                    for (const r of s.ArrayInt) this.fQi(r)?.SetSubItem(!0)
        }
    }
    YfM(t, e)
    {
        (t.GetOriginalItem() ?? t.GetRootItem())?.SetHierarchyIndex(e)
    }
    zfM()
    {
        for (const t of this.kKi.values()) t instanceof PhotoToggleSetItem_1.PhotoToggleSetItem && t.RefreshSubOption()
    }
    fQi(t)
    {
        return this.kKi.get(t)
    }
    async Rx0(e, i, s, r, h)
    {
        var a = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(e);
        if (a)
        {
            let t;
            switch (a.Type)
            {
                case 1:
                    var o = LguiUtil_1.LguiUtil.DuplicateActor(s.GetOwner(), i);
                    await (t = new PhotoSliderSetItem_1.PhotoSliderSetItem).CreateThenShowByActorAsync(o);
                    break;
                case 0:
                    var o = LguiUtil_1.LguiUtil.DuplicateActor(r.GetOwner(), i);
                    n = new PhotoToggleSetItem_1.PhotoToggleSetItem;
                    n.BindRefreshSubOptions(this.jfM), await (t = n).CreateThenShowByActorAsync(o);
                    break;
                case 2:
                    n = LguiUtil_1.LguiUtil.DuplicateActor(h.GetOwner(), i);
                    await (t = new PhotographDropDownSetup_1.PhotographDropDownSetup).CreateThenShowByActorAsync(n)
            }
            t && this.FfM.set(e, t)
        }
    }
    JfM()
    {
        for (const t of this.FfM.values()) t.Destroy();
        this.FfM.clear();
        this.kKi.clear();
        this.NfM.clear()
    }
    async XfM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.ViewModel.CurrentMode);
        t && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTemplateListByGroupId(t.PhotoTemplateGroupId); this.HfM.length = 0, t && this.HfM.push(...t), await this.VfM.RefreshByDataAsync(this.HfM, !1, !0), 0 < this.HfM.length) && this.VfM.GetSelectedGridIndex() < 0 && this.V2M()
    }
    V2M()
    {
        if (this.VfM && 0 !== this.HfM.length)
        {
            const e = this.N2M()?.TemplateId ?? 0;
            var t = this.HfM.findIndex(t => t.Id === e);
            t < 0 ? this.$fM() : (this.VfM.SelectGridProxy(t); this.ViewModel.CurrentTemplateId = this.HfM[t].Id)
        }
        else this.ViewModel.CurrentTemplateId = 1
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ViewModel.OnModeChanged.delete(this._dy);
        this.ViewModel.OnCameraReset.delete(this.F2M);
        this.JfM()
    }
    q2M(t)
    {
        var e, i;
        t.DAPath && (e = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()) && ((i = this.H2M()) && (i.HasDefaultState || i.CaptureDefaultState(); i.TemplateId = t.Id; i.TemplateDaPath = t.DAPath), e.ApplyTemplate(t.DAPath))
    }
    O2M(t)
    {
        var e;
        i = this.N2M();
        i && i.HasDefaultState && (e = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()) && (e.ApplyDefaultTemplate(i.DefaultLens), ControllerHolder_1.ControllerHolder.PhotographController.RestoreDepthOfField(i.DefaultDofMap); i.TemplateId = t.Id; i.TemplateDaPath = "", i.ClearDefaultState())
    }
    N2M()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.ViewModel.CurrentMode);
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetSessionSnapshot(t)?.Template
    }
    H2M()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.ViewModel.CurrentMode);
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetOrCreateSessionSnapshot(t).Template
    }
}
exports.PhotoSettingPanel = PhotoSettingPanel;
//# sourceMappingURL=PhotoSettingPanel.js.map
