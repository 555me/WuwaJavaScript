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
            for (const r of t)
            {
                var s = this.fQi(r);
                s && (s.SetActive(!0); s.SetLock(!1))
            }
            for (const a of e)
            {
                var o = this.fQi(a);
                if (o) switch (i)
                {
                    case 1:
                        o.SetActive(!1);
                        break;
                    case 2:
                        o.SetLock(!0)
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
            this.ViewModel.CurrentTemplateId = t.Id, t.DAPath && ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()?.ApplyTemplate(t.DAPath)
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
        this.ViewModel.OnCameraReset.add(this.yZS)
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
            const r = this.GetItem(9);
            a = this.GetItem(4);
            h = this.GetItem(5);
            n = this.GetItem(6);
            var e = [...t.PhotoSetupList];
            t = e.filter(t => !this.gZS.has(t));
            for (const l of this.fZS) this.gZS.get(l)?.SetUiActive(!1);
            this.fZS.clear();
            this.kKi.clear(), 0 < t.length && (a.SetUIActive(!0); h.SetUIActive(!0); n.SetUIActive(!0), await Promise.all(t.map(async t => this.Rx0(t, r, a, h, n))); a.SetUIActive(!1); h.SetUIActive(!1); n.SetUIActive(!1));
            for (let t = 0; t < e.length; t++)
            {
                var i = e[t];
                s = this.gZS.get(i);
                o = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfigById(i);
                s && o && (s.InitializeById(i); s.SetUiActive(!0); this.TZS(s, t); this.fZS.add(i); this.kKi.set(o.ValueType, s))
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
                    for (const o of s.ArrayInt) this.fQi(o)?.SetSubItem(!0)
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
    async Rx0(e, i, s, o, r)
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
                    var h = LguiUtil_1.LguiUtil.DuplicateActor(o.GetOwner(), i);
                    n = new PhotoToggleSetItem_1.PhotoToggleSetItem;
                    n.BindRefreshSubOptions(this.vZS), await (t = n).CreateThenShowByActorAsync(h);
                    break;
                case 2:
                    n = LguiUtil_1.LguiUtil.DuplicateActor(r.GetOwner(), i);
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
        t && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTemplateListByGroupId(t.PhotoTemplateGroupId); this.pZS.length = 0, t && this.pZS.push(...t), await this.CZS.RefreshByDataAsync(this.pZS, !1, !0), 0 < this.pZS.length) && this.CZS.GetSelectedGridIndex() < 0 && this.yZS()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.ViewModel.OnModeChanged.delete(this.E_y);
        this.ViewModel.OnCameraReset.delete(this.yZS);
        this.wZS()
    }
}
exports.PhotoSettingPanel = PhotoSettingPanel;
//# sourceMappingURL=PhotoSettingPanel.js.map
