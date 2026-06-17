"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoMainPanel = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../Ui/UiManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
KurotatoCountItemPanel_1 = require("./KurotatoCountItemPanel");
LOW_HP_PERCENT = .2;
class KurotatoMainPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.$Lp = void 0;
        this.WLp = void 0;
        this.KLp = void 0;
        this.yKd = void 0;
        this.QLp = void 0;
        this.XLp = void 0;
        this.EKd = void 0;
        this.Gbd = void 0;
        this.Cmt = 0;
        this.dmt = new UE.Margin;
        this.YLp = new KurotatoCountItemPanel_1.KurotatoCountItemPanel;
        this.zLp = new KurotatoCountItemPanel_1.KurotatoCountItemPanel;
        this.VNd = void 0;
        this.snt = -1;
        this.j1t = 0;
        this.W1t = 0;
        this.IKd = -1;
        this.TKd = 0;
        this.cam = -1;
        this.wKd = void 0;
        this.JLp = () =>
        {

            ControllerHolder_1.ControllerHolder.KurotatoController.OpenLeaveInstanceView()
        };
        this.ccC = () =>
        {};
        this.ucC = () =>
        {

            UiManager_1.UiManager.OpenView("KurotatoTabMainView")
        };
        this.vmt = () =>
        {

            this.Pnt()
        };
        this.IHd = () =>
        {

            this.Pnt(!0)
        };
        this.jNd = () =>
        {

            this.InitPlayerData()
        }
    }
    get LKd()
    {

        var t;
        return this.VNd && (t = this.VNd.Get(3)) && 0 < t ? t : 0
    }
    get tRd()
    {

        var t;
        return this.VNd && (t = this.VNd.Get(2)) && 0 < t ? this.cam = t : this.cam
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UIItem], [11, UE.UIText], [12, UE.UITexture], [13, UE.UISprite], [14, UE.UIText], [15, UE.UISprite], [16, UE.UISprite], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIText], [21, UE.UIItem], [20, UE.UIItem], [22, UE.UISprite]];
        this.BtnBindInfo = [[1;
this.JLp], [8;
this.ccC], [9;
this.ucC]]
    }
    async OnBeforeStartAsync()
    {

        await Promise.all([this.ZLp();
this.YLp.CreateThenShowByActorAsync(this.GetItem(21).GetOwner());
this.zLp.CreateThenShowByActorAsync(this.GetItem(20).GetOwner())])
    }
    OnStart()
    {

        this.$Lp = this.GetSprite(13);
        this.WLp = this.GetSprite(22);
        this.KLp = this.GetSprite(16);
        this.yKd = this.GetSprite(15);
        this.QLp = this.GetText(17);
        this.XLp = this.GetText(19);
        this.Gbd = this.GetText(7);
        this.EKd = this.GetItem(18).GetOwner().GetComponentByClass(UE.LGUICanvas.StaticClass());
        this.Cmt = this.QLp.GetWidth();
        this.TKd = CommonParamById_1.configCommonParamById.GetIntConfig("PlayerHPAttenuateBufferSpeed");
        this.wKd = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        this.YLp.SetUiActive(!1);
        this.zLp.SetUiActive(!1);
        this.ebp()
    }
    OnBeforeShow()
    {

        this.OnAddEventListener();
        this.RefreshAll()
    }
    OnBeforeHide()
    {

        this.OnRemoveEventListener()
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange; this.vmt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnKscPlayerHpChanged; this.IHd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated; this.jNd)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange; this.vmt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnKscPlayerHpChanged; this.IHd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated; this.jNd)
    }
    OnTick(t)
    {

        this.nmt(t)
    }
    async ZLp()
    {}
    RefreshAll()
    {

        this.InitPlayerData();
        this.RefreshRoleHead();
        this.RefreshExp();
        this.RefreshCurrencyNum(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetCurrencyCount());
        this.RefreshSpareGold(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetSpareGold())
    }
    RefreshRoleHead()
    {

        var t = ModelManager_1.ModelManager.KurotatoModel.GetRoleId();
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(t);
        t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t.RelatedCharacterId);
        this.SetTextureByPath(t.RoleHeadIconCircle; this.GetTexture(12))
    }
    RefreshExp()
    {

        var t, i, e, s;
        h = ModelManager_1.ModelManager.KurotatoModel;
        r = ConfigManager_1.ConfigManager.KurotatoConfig;
        n = h.GetCurLevelId();
        0 === n ? this.$Lp.SetFillAmount(0) : (t = h.BattleData.GetRoleLevel(); i = h.GetCurWaveStartLevel(); h = h.BattleData.GetRoleExp(); n = r.GetLevelConfig(n); s = r.GetMaxLevel(n.ActivityId); e = r.GetExpByLevel(t, n.ActivityId), s <= t ? this.$Lp.SetFillAmount(1) : (s = r.GetExpByLevel(t + 1, n.ActivityId); this.$Lp.SetFillAmount((h - e) / (s - e))); this.GetText(14).SetText(t.toString()); this.zLp.SetUiActive(i < t); this.zLp.Refresh(t - i))
    }
    RefreshCurrencyNum(t)
    {

        this.GetText(2).SetText(t.toString())
    }
    RefreshSpareGold(t)
    {

        this.GetText(4).SetText(t.toString())
    }
    RefreshComboNum(t)
    {

        this.Gbd.SetText(t.toString())
    }
    RefreshChestCount(t)
    {

        this.YLp.SetUiActive(0 < t);
        this.YLp.Refresh(t)
    }
    InitPlayerData()
    {

        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.KscPlayerEntity;
        t && (t = t.GetSkillComp()?.AttrSet_?.Attrs_) && (this.VNd = t; this.Pnt())
    }
    ebp()
    {

        this.WLp.SetUIActive(!1);
        this.KLp.SetUIActive(!0)
    }
    Pnt(t = !1)
    {

        var i, e;
        this.VNd && (i = this.LKd / this.tRd; this.dmt.Right = -(1 - i) * this.Cmt; this.EKd.SetRectClipOffset(this.dmt); e = Math.ceil(this.LKd) + "/" + Math.ceil(this.tRd); this.QLp.SetText(e); this.XLp.SetText(e); this.Cst(i), t ? this.fst() : this.ist(), (this.snt = i) <= 0) && this.wKd.PlayOrReplaySequenceByName("Dead")
    }
    Cst(t)
    {

        (t <= LOW_HP_PERCENT ? (this.WLp.SetUIActive(!0); this.KLp.SetUIActive(!1); this.WLp) : (this.WLp.SetUIActive(!1); this.KLp.SetUIActive(!0); this.KLp)).SetFillAmount(t)
    }
    fst()
    {

        var t, i;
        this.VNd && (t = this.LKd / this.tRd, (i = this.snt) <= t || (this.j1t = t; this.W1t = i; this.IKd = 0))
    }
    ist()
    {

        this.j1t = 0;
        this.W1t = 0;
        this.IKd = -1;
        this.yKd.SetUIActive(!1)
    }
    nmt(t)
    {

        var i; -
        1 !== this.IKd && (this.IKd >= this.TKd ? this.ist() : this.j1t >= this.W1t || (i = this.IKd / this.TKd; i = MathUtils_1.MathUtils.Lerp(this.W1t; this.j1t, i); this.yKd.SetFillAmount(i); this.yKd.SetUIActive(!0); this.IKd = this.IKd + t))
    }
}
exports.KurotatoMainPanel = KurotatoMainPanel;
//# sourceMappingURL=KurotatoMainPanel.js.map
