"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoSettleView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
KurotatoSettleRightPanel_1 = require("./KurotatoSettleRightPanel");
class KurotatoSettleView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.JAu = new KurotatoSettleRightPanel_1.KurotatoSettleRightPanel;
        this.B1p = new ButtonItem_1.ButtonItem;
        this.k1p = new ButtonItem_1.ButtonItem;
        this.q1p = new ButtonItem_1.ButtonItem;
        this.R0m = void 0;
        this.G1p = void 0;
        this.O1p = !1;
        this.S1p = 0;
        this.OWe = () => new AttributeItem;
        this.t1o = () => new SkillItem;
        this.F1p = () =>
        {

            this.GetItem(15).SetUIActive(!0);
            this.GetItem(1).SetUIActive(!1);
            this.GetItem(4).SetUIActive(!1);
            this.GetItem(11).SetUIActive(!1)
        };
        this.N1p = () =>
        {

            this.O1p = !this.O1p;
            this.V1p()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIGridLayout], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIScrollViewWithScrollbarComponent], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UITexture], [17, UE.UIText], [18, UE.UIText], [19, UE.UIText]];
        this.BtnBindInfo = [[1;
this.F1p], [4;
this.N1p]]
    }
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    async OnBeforeStartAsync()
    {

        this.iZa(), await Promise.all([this.H1p();
this.j1p();
this.$1p();
this.W1p()])
    }
    iZa()
    {

        this.S1p = 0
    }
    async H1p()
    {

        await this.JAu.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())
    }
    async j1p()
    {

        await this.B1p.CreateThenShowByActorAsync(this.GetItem(12).GetOwner());
        this.B1p.SetFunction(() =>
        {

            this.JAu.SetPageState(1)
        })
    }
    async $1p()
    {

        await this.k1p.CreateThenShowByActorAsync(this.GetItem(13).GetOwner());
        this.k1p.SetFunction(() =>
        {

            this.CloseMe()
        })
    }
    async W1p()
    {

        await this.q1p.CreateThenShowByActorAsync(this.GetItem(14).GetOwner());
        this.q1p.SetFunction(() =>
        {})
    }
    OnStart()
    {

        this.sdC();
        this.K1p();
        this.U5t();
        this.CdC();
        this.Q1p();
        this.V1p();
        this.cGu()
    }
    sdC()
    {

        this.R0m = new GenericLayout_1.GenericLayout(this.GetGridLayout(5); this.OWe; this.GetItem(5).GetOwner())
    }
    K1p()
    {

        this.G1p = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(8); this.t1o)
    }
    CdC()
    {

        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(t => 0 !== t.RoleType).map(t => (
        {

            AttrId: t.Id,
            Value: ModelManager_1.ModelManager.KurotatoModel.BattleData.GetPlayerPropertyValue(t.Id),
            IsRecommend: !1
        }));
        this.R0m.RefreshByData(t)
    }
    Q1p()
    {

        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(t => 0 !== t.RoleType).map(t => (
        {

            AttrId: t.Id,
            Value: ModelManager_1.ModelManager.KurotatoModel.BattleData.GetPlayerPropertyValue(t.Id),
            IsRecommend: !1
        }));
        this.G1p.RefreshByData(t)
    }
    U5t()
    {

        var t = ModelManager_1.ModelManager.KurotatoModel.GetRoleId();
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(t);
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t.RelatedCharacterId);
        this.SetTextureByPath(e.RolePortrait; this.GetTexture(0));
        this.GetText(2).ShowTextNew(t.Name);
        this.GetText(3).SetText(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetRoleLevel().toString())
    }
    V1p()
    {

        this.GetItem(5).SetUIActive(!this.O1p);
        this.GetItem(7).SetUIActive(this.O1p)
    }
    cGu()
    {

        this.B1p.GetRootItem().SetUIActive(0 === this.S1p);
        this.k1p.GetRootItem().SetUIActive(1 === this.S1p);
        this.q1p.GetRootItem().SetUIActive(1 === this.S1p)
    }
}
exports.KurotatoSettleView = KurotatoSettleView;
class AttributeItem extends GridProxyAbstract_1.GridProxyAbstract
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText]]
    }
    Refresh(t, e, i)
    {

        var s = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t.AttrId);
        this.SetTextureByPath(s.Icon; this.GetTexture(0));
        this.GetText(1).ShowTextNew(s.ShowName);
        this.GetText(2).SetText(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetPlayerPropertyValue(t.AttrId).toString())
    }
}
class SkillItem extends GridProxyAbstract_1.GridProxyAbstract
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(t, e, i)
    {

        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t.AttrId);
        this.GetText(0).SetText(t.Desc)
    }
}
//# sourceMappingURL=KurotatoSettleView.js.map
