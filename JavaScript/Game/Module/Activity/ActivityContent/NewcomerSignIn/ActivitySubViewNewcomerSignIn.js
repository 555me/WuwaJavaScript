"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewNewcomerSignIn = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
RoleDescribeComponent_1 = require("../../../Gacha/GachaMainView/RoleDescribeComponent");
RoleController_1 = require("../../../RoleUi/RoleController");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
SimpleGenericLayout_1 = require("../../../Util/Layout/SimpleGenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
WeaponTrialData_1 = require("../../../Weapon/Data/WeaponTrialData");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySevenDaySignController_1 = require("../SevenDaySign/ActivitySevenDaySignController");
NewcomerSignInItem_1 = require("./NewcomerSignInItem");
NEWCOMER_LOGO_MALE_RESOURCE_ID = "T_NewcomerLogoMale";
NEWCOMER_LOGO_FEMALE_RESOURCE_ID = "T_NewcomerLogoFemale";
class ActivitySubViewNewcomerSignIn extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.Layout = void 0;
        this.w5e = void 0;
        this.Tq0 = void 0;
        this.mWt = void 0;
        this.Rq0 = [];
        this.Erv = new Map;
        this.Lq0 = new Map;
        this.wq0 = new Map;
        this.bq0 = void 0;
        this.Pq0 = -1;
        this.Aq0 = () =>
        {
            this.Uq0(this.Pq0 - 1)
        };
        this.Dq0 = () =>
        {
            this.Uq0(this.Pq0 + 1)
        };
        this.xq0 = () =>
        {
            var i = this.Rq0[this.Pq0];
            if (i && 2 === i.PreviewType)
            {
                var e = [];
                for (const s of i.PreviewList)
                {
                    var t = new WeaponTrialData_1.WeaponTrialData;
                    t.SetTrialId(s), e.push(t)
                }
                i = {
                    WeaponDataList: e,
                    SelectedIndex: 0
                };
                UiManager_1.UiManager.OpenView("WeaponPreviewView", i)
            }
        };
        this.Bq0 = () =>
        {
            var i;
            this.w5e.GetFreeRewardIsGet() ? (i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.Tq0.FreeDropId), ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(i[0][0].ItemId)) : ActivitySevenDaySignController_1.ActivitySevenDaySignController.GetActivityFreeDrop(this.w5e.Id)
        };
        this.kq0 = () =>
        {
            var i = this.Rq0[this.Pq0];
            i && 1 === i.PreviewType && RoleController_1.RoleController.OpenRoleMainView(1, 0, i.PreviewList)
        };
        this.qq0 = () =>
        {
            var i = (this.Rq0 ?? []).findIndex(i => this.w5e.GetRewardStateByDay(i.GrandRewardIndex - 1) !== Protocol_1.Aki.Protocol.zps.ovs);
            this.Uq0(0 <= i ? i : 0)
        };
        this.sGe = () =>
        {
            var i = new NewcomerSignInItem_1.NewcomerSignInItem;
            return i.SetActivityData(this.w5e);
            i.SetGrandRewardConfigMap(this.Erv), i
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UILayoutBase], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIHorizontalLayout], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIText], [16, UE.UIText], [17, UE.UITexture], [18, UE.UITexture], [19, UE.UIText]];
        this.BtnBindInfo = [[1;
this.Aq0], [2;
this.Dq0], [14;
this.xq0], [3;
this.Bq0]]
    }
    OnSetData()
    {
        this.w5e = this.ActivityBaseData
    }
    async OnBeforeStartAsync()
    {
        this.Tq0 = ConfigManager_1.ConfigManager.ActivitySevenDaySignConfig.GetActivitySignById(this.w5e.Id);
        this.Layout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(9); this.sGe; this.GetItem(10).GetOwner());
        this.bq0 = new SimpleGenericLayout_1.SimpleGenericLayout(this.GetHorizontalLayout(12));
        this.mWt = new RoleDescribeComponent_1.RoleDescribeComponent, await this.mWt.CreateByActorAsync(this.GetItem(7).GetOwner());
        this.mWt.OnClickLookCallback = () =>
        {
            this.kq0()
        }
    }
    OnStart()
    {
        for (const r of this.Tq0.GrandRewardId)
        {
            var i = ConfigManager_1.ConfigManager.ActivitySignGrandRewardConfig.GetById(r);
            i && (this.Rq0.push(i); this.Erv.set(i.GrandRewardIndex, i))
        }
        this.Layout.RefreshByData(this.Tq0.SignRewards);
        this.qq0();
        this.w5e.GetFreeRewardIsGet() || ActivitySevenDaySignController_1.ActivitySevenDaySignController.GetActivityFreeDrop(this.w5e.Id);
        var e;
        t = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(this.w5e.Id);
        t = (t && this.GetText(15).ShowTextNew(t.Name), ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.Tq0.FreeDropId));
        t = (this.GetText(16).SetText("X" + t[0][1].toString()); this.GetTexture(17));
        s = this.GetTexture(18);
        t && s && (e = 1 === (ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ?? 2) ? NEWCOMER_LOGO_MALE_RESOURCE_ID : NEWCOMER_LOGO_FEMALE_RESOURCE_ID; e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)) && (this.SetTextureByPath(e, t); this.SetTextureByPath(e, s))
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseGachaSceneView; this.qq0)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseGachaSceneView; this.qq0)
    }
    OnRefreshView()
    {
        this.Layout.RefreshByData(this.Tq0.SignRewards);
        this.GetItem(5).SetUIActive(this.w5e.GetFreeRewardIsGet())
    }
    Uq0(i)
    {
        this.Pq0 === i || i < 0 || i >= this.Rq0.length || this.Rq0[i] && (this.SetButtonUiActive(1, 0 < i); this.SetButtonUiActive(2, i < this.Rq0.length - 1); this.Gq0(i))
    }
    Gq0(i)
    {
        var e = this.Rq0[i];
        switch (this.GetItem(7).SetUIActive(1 === e.PreviewType); this.GetItem(8).SetUIActive(2 === e.PreviewType), e.PreviewType)
        {
            case 1:
                var t = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(e.PreviewList[0]);
                t && this.mWt && (this.mWt.Update(t.ParentId); this.mWt.SetLookBtnActive(!0));
                break;
            case 2:
                var t = e.GrandRewardIndex;
                t = this.Tq0.SignRewards[t - 1];
                t && ((t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.ItemId)) && this.bq0.RebuildLayout(t.QualityId); this.GetText(11).ShowTextNew(e.GrandTitle))
        }
        this.GetText(6).ShowTextNew(e.GrandDesc);
        this.Lq0.has(this.Pq0) && this.Lq0.get(this.Pq0).SetUIActive(!1);
        var s = this.Pq0 > i ? "Switch" : "Switch2";
        this.Lq0.has(i) ? (this.Lq0.get(i).SetUIActive(!0); this.PlaySubViewSequence(s)) : this.Oq0(i, s);
        this.Pq0 = i
    }
    async Oq0(r, n)
    {
        var i;
        this.Lq0.has(r) || this.wq0.has(r) || (i = (async () =>
        {
            try
            {
                var i;
                e = this.Rq0[r];
                t = this.GetItem(0);
                s = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(e.GrandSourcePath, t);
                s && (this.IsDestroyOrDestroying ? UE.LGUIBPLibrary.DestroyActorWithHierarchy(s, !0) : ((i = s.GetComponentByClass(UE.UIItem.StaticClass())).SetUIActive(this.Pq0 === r); this.Lq0.set(r, i); this.LevelSequencePlayer && this.PlaySubViewSequence(n)))
            }
            finally
            {
                this.wq0.delete(r)
            }
        })(); this.wq0.set(r, i))
    }
    OnSequenceStart(i)
    {
        "Start" === i && this.Layout?.GetUiAnimController()?.Play()
    }
    OnTimer(i)
    {
        var e, t, s;
        this.ActivityBaseData && ([e, t] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this.ActivityBaseData); s = this.GetText(19)) && (s.SetUIActive(e); s.SetText(t))
    }
}
exports.ActivitySubViewNewcomerSignIn = ActivitySubViewNewcomerSignIn;
//# sourceMappingURL=ActivitySubViewNewcomerSignIn.js.map
