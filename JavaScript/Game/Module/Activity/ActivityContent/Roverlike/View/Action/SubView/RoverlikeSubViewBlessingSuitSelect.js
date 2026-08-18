"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeSubViewBlessingSuitSelect = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ButtonItem_1 = require("../../../../../../Common/Button/ButtonItem");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
GenericScrollViewNew_1 = require("../../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../../../ActivityControllerHolder");
RoverlikeBlessingCardItem_1 = require("../../Card/RoverlikeBlessingCardItem");
RoverlikeBlessingRoleItem_1 = require("../Item/RoverlikeBlessingRoleItem");
RoverlikeActionSubViewBase_1 = require("../RoverlikeActionSubViewBase");
class RoverlikeSubViewBlessingSuitSelect extends RoverlikeActionSubViewBase_1.RoverlikeActionSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.y5c = void 0;
        this.tFe = void 0;
        this.m0o = [];
        this.m8t = void 0;
        this.qRv = [];
        this.ORv = 0;
        this.FRv = new Map;
        this.OWm = () =>
        {
            this.qRv.length <= 1 || (this.ORv = (this.ORv + 1) % this.qRv.length; this.NRv())
        };
        this.qWm = () =>
        {
            this.qRv.length <= 1 || (this.ORv = (this.ORv - 1 + this.qRv.length) % this.qRv.length; this.NRv())
        };
        this.Htu = () =>
        {
            this.TryInteractAction(() =>
            {
                var e;
                t = this.qRv[this.ORv];
                t && (e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData()) && ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueBlessGroupSelectRequest(e.Id, t.SuitId; e =>
                {
                    e && ControllerHolder_1.ControllerHolder.RoverlikeController.FinishActionSubView(this.IncId)
                })
            })
        };
        this.T81 = e =>
        {
            this.HRv() !== e.RoleId && void 0 !== (e = this.FRv.get(e.RoleId)) && (this.ORv = e; this.NRv())
        };
        this.mvt = () => new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem;
        this.uyi = () =>
        {
            var e = new RoverlikeBlessingRoleItem_1.RoverlikeBlessingRoleItem;
            return e.BindOnRoleClick(this.T81), e
        };
        this.Rpy = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeBlessingSuitSelect")
        }
    }
    get SubViewType()
    {
        return 2
    }
    get ResourceId()
    {
        return "UiItem_RoverlikeBlessingSetChoose"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIVerticalLayout], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[2;
this.OWm], [3;
this.qWm]]
    }
    OnStart()
    {
        this.m8t = new ButtonItem_1.ButtonItem(this.GetItem(6));
        this.m8t.SetFunction(this.Htu);
        this.y5c = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.mvt);
        this.tFe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4); this.uyi; this.GetItem(5).GetOwner())
    }
    NRv()
    {
        this.zlo();
        this.VRv()
    }
    $Av()
    {
        var t = new Set;
        this.m0o = [];
        this.FRv.clear();
        for (let e = 0; e < this.qRv.length; e++)
        {
            var i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessGroupConfig(this.qRv[e].SuitId);
            i && !t.has(i.BlessRoleId) && (t.add(i.BlessRoleId); this.FRv.set(i.BlessRoleId, e); i = {
                RoleId: i.BlessRoleId,
                IsSelected: !1
            }; this.m0o.push(i))
        }
        this.KB_()
    }
    KB_()
    {
        var e = 1 < this.m0o.length;
        this.GetButton(2).RootUIComp.SetUIActive(e);
        this.GetButton(3).RootUIComp.SetUIActive(e);
        this.tFe?.RefreshByData(this.m0o, () =>
        {
            this.zlo()
        }, !0)
    }
    zlo()
    {
        var e = this.HRv();
        0 < e && this.tFe?.SelectGridProxyByKey(e, !1)
    }
    HRv()
    {
        var e = this.qRv[this.ORv];
        return e ? ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessGroupConfig(e.SuitId)?.BlessRoleId ?? 0 : 0
    }
    VRv()
    {
        var e = this.qRv[this.ORv];
        if (e)
        {
            var t = [];
            for (const i of e.BlessingIdList) t.push(
            {
                BlessId: i,
                AllowToggleInteract: !1
            });
            this.y5c.RefreshByData(t; this.Rpy, !0)
        }
    }
    OnRefreshSubView()
    {
        var e = this.OpenParam;
        e && 0 !== e.SuitDataList.length && (this.qRv = e.SuitDataList; this.ORv = e.SelectedIndex; this.$Av(); this.VRv())
    }
}
exports.RoverlikeSubViewBlessingSuitSelect = RoverlikeSubViewBlessingSuitSelect;
//# sourceMappingURL=RoverlikeSubViewBlessingSuitSelect.js.map
