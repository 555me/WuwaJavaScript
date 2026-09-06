"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordGymChallengeRecordView = void 0;
const UE = require("ue");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LoopScrollSmallItemGrid_1 = require("../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
FormationDefine_1 = require("../../Formation/FormationDefine");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
LordGymDefine_1 = require("../LordGymDefine");
class LordGymChallengeRecordView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.IJl = 0;
        this.Wiv = 0;
        this.oX0 = 0;
        this.nX0 = 0;
        this.sX0 = [];
        this.ruf = void 0;
        this.bSi = void 0;
        this.aX0 = [];
        this.Hea = void 0;
        this.zPv = "switch";
        this.AMo = () =>
        {
            this.CloseMe()
        };
        this.hX0 = t =>
        {
            this.oX0 === t ? this.lX0() : (this.oX0 = t; this.lX0(); this._X0(); this.OSi(); this.sFe())
        };
        this.uX0 = () =>
        {
            var t = this.sX0.indexOf(this.nX0);
            t <= 0 || (this.nX0 = this.sX0[t - 1]; this.cX0(); this.OSi(); this.sFe())
        };
        this.dX0 = () =>
        {
            var t = this.sX0.indexOf(this.nX0);
            t < 0 || t >= this.sX0.length - 1 || (this.nX0 = this.sX0[t + 1]; this.cX0(); this.OSi(); this.sFe())
        };
        this.Hwn = () => new LordGymFilterTypeTabItem(this.hX0);
        this.VSi = () => new LordGymRecordItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UIScrollViewWithScrollbarComponent], [7, UE.UIItem], [8, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.uX0], [4;
this.dX0]]
    }
    async OnBeforeStartAsync()
    {
        var t = this.OpenParam;
        "number" == typeof t ? this.IJl = t : t && "object" == typeof t && (this.IJl = (t = t).EntranceId ?? 0; this.Wiv = t.Difficulty ?? 0);
        this.aX0 = (ConfigManager_1.ConfigManager.LordGymConfig.GetAllLordGymFilterTypeConfig() ?? []).filter(t => t.Id in LordGymDefine_1.ELordGymFilter);
        this.ruf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.Hwn);
        this.bSi = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6); this.VSi);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), await Promise.all([this.ruf.RefreshByDataAsync(this.aX0);
this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())]);
        this.lqe.SetCloseCallBack(this.AMo);
        this.lqe.SetTitleByTextIdAndArgNew("LordRecordTitile_01")
    }
    OnStart()
    {
        var t = this.mX0();
        this.oX0 = this.aX0[t]?.Id ?? 0, 0 < this.Wiv && (this.nX0 = this.Wiv);
        this.lX0();
        this._X0();
        this.OSi()
    }
    lX0()
    {
        for (const t of this.ruf?.GetScrollItemList() ?? []) t.SetToggleActive(t.GetFilterTypeId() === this.oX0)
    }
    OnBeforeDestroy()
    {
        this.ruf = void 0;
        this.bSi = void 0;
        this.lqe = void 0;
        this.Hea = void 0
    }
    sFe()
    {
        this.Hea?.StopSequenceByKey(this.zPv);
        this.Hea?.PlayLevelSequenceByName(this.zPv)
    }
    mX0()
    {
        if (0 !== this.aX0.length && 0 < this.IJl)
        {
            var t = ConfigManager_1.ConfigManager.LordGymConfig;
            for (const i of t.GetLordGymEntranceLordList(this.IJl) ?? [])
            {
                var e = t.GetLordGymConfig(i);
                if (e)
                {
                    const s = e.FilterType;
                    e = this.aX0.findIndex(t => t.Id === s);
                    if (0 <= e) return e
                }
            }
        }
        return 0
    }
    Kiv(t)
    {
        return t.FilterType === this.oX0
    }
    _X0()
    {
        this.sX0 = this.gX0(), 0 < this.sX0.length ? this.sX0.includes(this.nX0) || (this.nX0 = this.sX0[0]) : this.nX0 = 0;
        this.cX0();
        this.fX0()
    }
    gX0()
    {
        if (!this.oX0) return [];
        var t = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymAllConfig() ?? [];
        e = new Set;
        for (const i of t) i.IsDebug || this.Kiv(i) && ModelManager_1.ModelManager.LordGymModel.GetLordGymIsUnLock(i.Id) && e.add(i.Difficulty);
        return Array.from(e).sort((t, e) => t - e)
    }
    cX0()
    {
        var t = this.GetText(5);
        t && (0 === this.nX0 ? t.SetUIActive(!1) : (t.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(t, "LordGymDifficulty"; this.nX0.toString())))
    }
    fX0()
    {
        var t = 1 < this.sX0.length;
        this.GetButton(3)?.RootUIComp.SetUIActive(t);
        this.GetButton(4)?.RootUIComp.SetUIActive(t)
    }
    HSi()
    {
        if (!this.oX0 || !this.nX0) return [];
        var t = [];
        for (const e of ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymAllConfig() ?? []) e.IsDebug || this.Kiv(e) && e.Difficulty === this.nX0 && ModelManager_1.ModelManager.LordGymModel.GetLordGymIsUnLock(e.Id) && t.push(e);
        return t.sort((t, e) => t.Id - e.Id), t
    }
    OSi()
    {
        var t = this.HSi();
        this.bSi.RefreshByData(t);
        this.GetItem(8)?.SetUIActive(0 === t.length);
        this.bSi.SetActive(0 < t.length)
    }
}
exports.LordGymChallengeRecordView = LordGymChallengeRecordView;
class LordGymFilterTypeTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor(t)
    {
        super();
        this.Bn = t;
        this.pX0 = 0;
        this.N8e = () =>
        {
            this.Bn(this.pX0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UIText], [3, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    Refresh(t, e, i)
    {
        this.pX0 = t.Id, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name)
    }
    GetFilterTypeId()
    {
        return this.pX0
    }
    SetToggleActive(t)
    {
        this.GetExtendToggle(0)?.SetToggleState(t ? 1 : 0, !1)
    }
    GetKey(t, e)
    {
        return t.Id
    }
}
class LordGymRecordItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0;
        this.tFe = void 0;
        this.uyi = () => new RoleItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText], [7, UE.UITexture]];
        this.BtnBindInfo = []
    }
    OnStart()
    {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.uyi)
    }
    Clear()
    {}
    OnSelected(t)
    {}
    OnDeselected(t)
    {}
    Refresh(t, e, i)
    {
        var s, r, h;
        o = t.MonsterList?.[0];
        o && (h = this.vX0(t.Id); this.SetTextureByPath(h; this.GetTexture(7)); h = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterName(o); this.GetText(0).SetText(h), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "Text_InstanceDungeonRecommendLevel_Text", t.MonsterLevel.toString()); o = ModelManager_1.ModelManager.LordGymModel.GetLordGymIsUnLock(t.Id); h = ModelManager_1.ModelManager.LordGymModel.GetLastGymFinish(t.Id); s = void 0 !== (t = ModelManager_1.ModelManager.LordGymModel.LordGymRecord.get(t.Id)); r = !o || !h; h = o && h && !s, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "PrefabTextItem_LordLocked_Text"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "PrefabTextItem_LordNorecord_Text"); this.GetItem(5).SetUIActive(r); this.GetText(4).SetUIActive(h); this.GetText(2).SetUIActive(s && o); this.tFe.SetActive(s), o) && s && (this.GetText(2)?.SetText(TimeUtil_1.TimeUtil.GetTimeString(t.Qxs)); this.tFe.RefreshByData(this.cyi(t)))
    }
    cyi(e)
    {
        var i = Array(FormationDefine_1.FORMATION_MAX_SLOT_COUNT);
        for (let t = 0; t < FormationDefine_1.FORMATION_MAX_SLOT_COUNT; t++) i[t] = e.C5n[t] ??
        {
            RoleId: -1,
            Level: 1
        };
        return i
    }
    vX0(t)
    {
        let e = 0;
        for (const i of ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceAllConfig() ?? [])
            if (i.LordGymList?.includes(t))
            {
                e = i.Id;
                break
            } if (0 !== e)
            for (const s of ConfigManager_1.ConfigManager.AdventureModuleConfig.GetAllSilentAreaDetection() ?? [])
                if (61 === s.Secondary && s.AdditionalId === e) return s.BigIcon;
        return ""
    }
    GetKey(t, e)
    {
        return t.Id
    }
}
class RoleItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{
    constructor()
    {
        super(...arguments);
        this.myi = void 0
    }
    async OnCreateAsync()
    {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("UiItem_ItemBNoneRole");
        t = await this.LoadPrefabAsync(t; this.RootItem);
        this.myi = t.GetComponentByClass(UE.UIItem.StaticClass())
    }
    OnRefresh(t, e, i)
    {
        var s = t.Q6n;
        !s || s < 0 ? (this.ApplyEmptyWithoutAddSmallItemGrid(
        {
            Type: 1
        }); this.myi?.SetUIActive(!0)) : (this.myi?.SetUIActive(!1); s = {
            Data: t,
            ElementId: (t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(s)).ElementId,
            Type: 2,
            ItemConfigId: t.Id,
            QualityId: t.QualityId
        }; this.Apply(s))
    }
}
//# sourceMappingURL=LordGymChallengeRecordView.js.map
