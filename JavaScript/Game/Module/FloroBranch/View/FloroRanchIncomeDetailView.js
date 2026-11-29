"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloroRanchIncomeDetailView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
CommonDropDown_1 = require("../../Common/DropDown/CommonDropDown");
OneTextDropDownItem_1 = require("../../Common/DropDown/Item/OneText/OneTextDropDownItem");
OneTextTitleItem_1 = require("../../Common/DropDown/Item/OneText/OneTextTitleItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
FloroRanchTipData_1 = require("../Data/FloroRanchTipData");
FloroRanchDefine_1 = require("../FloroRanchDefine");
FloroRanchCommonTipItem_1 = require("./Item/FloroRanchCommonTipItem");
FloroRanchIncomeItem_1 = require("./Item/FloroRanchIncomeItem");
FloroRanchTerrainTipItem_1 = require("./Item/FloroRanchTerrainTipItem");
class FloroRanchIncomeDetailView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Dvu = void 0;
        this.VRu = [];
        this.BSi = void 0;
        this.jRu = void 0;
        this.kvu = !1;
        this.pUt = !0;
        this.ypt = [];
        this.rVu = -1;
        this.IOu = void 0;
        this.c3u = void 0;
        this.d3u = void 0;
        this.m3u = void 0;
        this.f3u = void 0;
        this.DOu = void 0;
        this.$_u = () =>
        {
            var i = new FloroRanchIncomeItem_1.FloroRanchIncomeItem;
            return i.BindClickCallBack(this.$Ru);
            i.SetSelectState(!1);
            this.VRu.push(i), i
        };
        this.$Ru = (i, e) =>
        {
            this.aWt(i);
            var i = e.CheckGetComponent(0);
            t = i.Point;
            s = i.IsValid && -1 !== t;
            s ? this.jt_(e) : (-1 === t && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_AnimalBehind"); this.aVu()), s && 2 !== e.EntityType ? i?.IsValid && s ? this.DOu?.(t) : this.DOu?.(0) : this.DOu?.(-1)
        };
        this.$Yl = i =>
        {
            this.WRu(!1; this.rVu);
            this.uju();
            this.d3u.GetRootItem().SetUIActive(!1);
            this.c3u.GetRootItem().SetUIActive(!1);
            this.DOu?.(-1)
        };
        this.fbu = (i, e) =>
        {
            this.jRu = e;
            this.uju();
            this.sVu()
        };
        this.Suu = i =>
        {
            return new LguiUtil_1.TableTextArgNew(i.Name)
        };
        this.qvu = () =>
        {
            this.kvu = !this.kvu;
            this.uju();
            this.sVu()
        };
        this.gbu = () =>
        {
            this.pUt = !this.pUt;
            this.uju();
            this.sVu()
        };
        this.dV1 = () =>
        {
            this.DOu?.(-1);
            this.sVu();
            this.CloseMe()
        };
        this.W3u = i =>
        {
            "Close" === i && this.c3u?.SetUiActive(!1)
        };
        this.Q3u = i =>
        {
            "Close" === i && this.d3u?.SetUiActive(!1)
        };
        this.rqu = () =>
        {
            var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.OwnCardEntityCount;
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "Farm_ShowAllAnimal", i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[2, UE.UIText], [1, UE.UITexture], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIItem], [0, UE.UIButtonComponent], [6, UE.UIExtendToggle], [7, UE.UIExtendToggle], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.dV1], [7;
this.qvu], [6;
this.gbu], [10;
this.dV1]]
    }
    async OnBeforeStartAsync()
    {
        this.DOu = this.OpenParam;
        this.IOu = new FloroRanchTipData_1.FloroRanchTipData;
        this.Dvu = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.$_u);
        var i = [];
        e = this.GetItem(9);
        this.d3u = new FloroRanchTerrainTipItem_1.FloroRanchTerrainTipItem, i.push(this.d3u.CreateByResourceIdAsync("PnlMapInfo", e, !1));
        this.c3u = new FloroRanchCommonTipItem_1.FloroRanchCommonTipItem, i.push(this.c3u.CreateByResourceIdAsync("PnlCardItemInfo", e, !1));
        this.BSi = new CommonDropDown_1.CommonDropDown(this.GetItem(5); i => new OneTextDropDownItem_1.OneTextDropDownItem(i); i => new OneTextTitleItem_1.OneTextTitleItem(i)), i.push(this.BSi.Init()), await Promise.all(i);
        this.m3u = new LevelSequencePlayer_1.LevelSequencePlayer(this.c3u.GetRootItem());
        this.m3u.BindSequenceCloseEvent(this.W3u);
        this.f3u = new LevelSequencePlayer_1.LevelSequencePlayer(this.d3u.GetRootItem());
        this.f3u.BindSequenceCloseEvent(this.Q3u)
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.RefreshLastIncomeEntityList();
        this.kvu = !1;
        this.pUt = !0;
        this.GetText(2).SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetLastDayIncome())), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "Farm_ShowAllAnimal", ModelManager_1.ModelManager.FloroRanchGamePlayModel.OwnCardEntityCount);
        this.SetTextureByPath(ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCurrencyConfig(1).GetSmallIcon(); this.GetTexture(1));
        this.uju()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFloroRanchCardEntityCountChange; this.rqu)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFloroRanchCardEntityCountChange; this.rqu)
    }
    OnStart()
    {
        var i = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchFilterTypeConfigList();
        i.length <= 0 ? this.BSi.SetUiActive(!1) : (this.jRu = i[0]; this.BSi.InitScroll(i; this.Suu, 0); this.BSi.SetShowType(1); this.BSi.SetOnSelectCall(this.fbu))
    }
    aWt(i)
    {
        this.WRu(!1; this.rVu), i < 0 || i >= this.ypt.length || i === this.rVu ? this.rVu = -1 : this.rVu = i;
        this.WRu(!0, i)
    }
    sVu()
    {
        this.aWt(-1);
        this.aVu();
        this.DOu?.(-1)
    }
    hVu(e)
    {
        var i = e.EntityType;
        t = e.CheckGetComponent(0).Point;
        switch (i)
        {
            case 1:
            {
                let i = void 0; -
                1 !== t && (i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetTerrainEntityByPoint(t));
                this.IOu.ChangeTipInfo(1, e, i)
            }
            break;
            case 0:
            {
                let i = void 0; -
                1 !== t && (i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCardEntityByPoint(t));
                this.IOu.ChangeTipInfo(1, i, e)
            }
            break;
            case 2:
                this.IOu.ChangeTipInfo(2, e, void 0);
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 79, "SetTipType Invalid entity type:", ["entityType", i])
        }
    }
    jt_(i)
    {
        this.hVu(i);
        var i = this.IOu.LastMainEntityData;
        e = this.IOu.LastSubEntityData;
        t = this.IOu.MainEntityData;
        s = this.IOu.SubEntityData;
        h = this.IOu.LastTipType;
        o = this.IOu.TipType;
        h = 0 === h || 0 === o;
        t ? this.C3u(h) : i && this.p3u(h), s ? this.y3u(h) : e && this.S3u(h)
    }
    sXM(i, e)
    {
        i.IsPlayingSequence(e) && i.StopSequenceByKey(e)
    }
    S3u(i = !0)
    {
        this.sXM(this.f3u, "Start");
        this.f3u.PlayLevelSequenceByName("Close"), i || (this.f3u.EndSequenceLastFrame("Close"); this.d3u?.SetUiActive(!1))
    }
    p3u(i = !0)
    {
        this.sXM(this.m3u, "Start");
        this.m3u.PlayLevelSequenceByName("Close"), i || (this.m3u.EndSequenceLastFrame("Close"); this.c3u?.SetUiActive(!1))
    }
    y3u(i = !0)
    {
        var e = this.IOu.SubEntityData;
        e = (this.d3u.RefreshInfoTipByEntity(e); this.IOu.MainEntityData);
        this.iVu(!!e ? FloroRanchDefine_1.FLORO_RANCH_TERRAIN_TIP_HEIGHT_SHORT : FloroRanchDefine_1.FLORO_RANCH_TERRAIN_TIP_HEIGHT_HIGHER);
        this.sXM(this.f3u, "Close");
        this.f3u.PlayLevelSequenceByName("Start"), i || this.f3u.EndSequenceLastFrame("Start")
    }
    C3u(i = !0)
    {
        var e = this.IOu.MainEntityData;
        this.c3u?.RefreshInfoTipByParam(
        {
            TipType: 0,
            EntityData: e,
            RemoveCallback: this.$Yl,
            CurrencyData: void 0
        });
        this.sXM(this.m3u, "Close");
        this.m3u.PlayLevelSequenceByName("Start"), i || this.m3u.EndSequenceLastFrame("Start")
    }
    aVu()
    {
        this.IOu.ChangeTipInfo(0, void 0, void 0);
        this.p3u();
        this.S3u()
    }
    iVu(i)
    {
        var e = this.d3u?.GetRootItem();
        e && e.SetHeight(i)
    }
    WRu(i, e)
    {
        e < 0 || e >= this.VRu.length || this.VRu[e].SetSelectState(i)
    }
    uju()
    {
        this.ypt = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetLastIncomeEntityList(this.jRu; this.pUt; this.kvu);
        this.Dvu.RefreshByData(this.ypt);
        this.GetItem(11).SetUIActive(this.ypt.length <= 0)
    }
}
exports.FloroRanchIncomeDetailView = FloroRanchIncomeDetailView;
//# sourceMappingURL=FloroRanchIncomeDetailView.js.map
