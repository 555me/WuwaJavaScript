"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoEnemyDetailBookTabTog = exports.KurotatoEnemyDetailBookMainView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
KurotatoEnemyData_1 = require("../../Data/KurotatoEnemyData");
KurotatoDefine_1 = require("../../KurotatoDefine");
KurotatoEnemyDetailBookInfoPanel_1 = require("./KurotatoEnemyDetailBookInfoPanel");
KurotatoEnemyDetailBookItem_1 = require("./KurotatoEnemyDetailBookItem");
class KurotatoEnemyDetailBookMainView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.lqe = void 0;
        this.xyp = 1001;
        this.Byp = 0;
        this.kyp = 0;
        this.qyp = void 0;
        this.Gyp = [0, 1];
        this.ScrollView = void 0;
        this.BigItemDataListMap = new Map;
        this.Oyp = void 0;
        this.Fyp = void 0;
        this.Nyp = void 0;
        this.Vyp = () =>
        {

            var t = new KurotatoEnemyDetailBookTabTog;
            return t.OnTogClickCallBack = this.Hyp;
            t.CanExecuteChangeFunc = this.jyp, t
        };
        this.$yp = () =>
        {

            var t = new KurotatoEnemyDetailBookItem_1.KurotatoEnemyDetailBookBigItem;
            return t.CanGridItemExecuteChangeCb = this.Wyp, t
        };
        this.Hyp = t =>
        {

            this.Byp = t;
            this.qyp?.SelectGridProxy(t);
            this.Og()
        };
        this.jyp = t =>
        {

            return this.qyp?.GetSelectedGridIndex() !== t
        };
        this.ywf = t =>
        {

            var e = this.ScrollView.GetScrollItemList();
            this.rzc(t);
            for (const i of e) i.CheckSelectedStateIsInBigItem(t);
            this.Kyp()
        };
        this.Wyp = t =>
        {

            switch (this.Byp)
            {

                case 0:
                    return this.Oyp !== t;
                case 1:
                    return this.Fyp !== t
            }
            return !1
        };
        this.XOe = () =>
        {

            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(KurotatoDefine_1.KUROTATOENEMYDETAILBOOK_HELP_ID)
        };
        this.lPe = () =>
        {

            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.OpenParam && (t = this.OpenParam; this.xyp = t.TargetLevel; this.kyp = t.TargetWave; this.Byp = 0 < t.TargetWave ? 1 : 0);
        var t = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.Nyp = new KurotatoEnemyDetailBookInfoPanel_1.KurotatoEnemyDetailBookInfoPanel(this);
        this.qyp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.Vyp);
        this.ScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.$yp), t.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), t.push(this.Nyp.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), t.push(this.qyp.RefreshByDataAsync(this.Gyp)), await Promise.all(t);
        this.lqe.SetHelpCallBack(this.XOe);
        this.lqe.SetCloseCallBack(this.lPe)
    }
    OnStart()
    {

        this.Qyp()
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoEnemyDetailBookGridItemClick; this.ywf)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoEnemyDetailBookGridItemClick; this.ywf)
    }
    OnBeforeShow()
    {

        var t = this.BigItemDataListMap.get(1);
        t = (t && 0 < t.length && (t = t[Math.max(this.kyp - 1, 0)].GetMonsterGridItemDataList()) && 0 < t.length && (this.Fyp = t[0]); this.BigItemDataListMap.get(0));
        t && 0 < t.length && (t = t[0].GetMonsterGridItemDataList()) && 0 < t.length && (this.Oyp = t[0]), 0 < this.kyp ? this.Hyp(1) : this.Hyp(0)
    }
    Qyp()
    {

        var e = [];
        t = [];
        for (let t = 3; 1 <= t; t--)
        {

            var i = new KurotatoEnemyData_1.KurotatoEnemyDetailBookBigItemDataAll(this.xyp, t);
            0 < i.GetMonsterGridItemDataList().length && e.push(i)
        }
        var s = ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveByLevelId(this.xyp);
        if (s && 0 !== s.length)
        {

            for (const o of s)
            {

                var r = o.Wave;
                r = new KurotatoEnemyData_1.KurotatoEnemyDetailBookBigItemDataWave(this.xyp, r; this.kyp);
                t.push(r)
            }
            this.BigItemDataListMap.set(0, e);
            this.BigItemDataListMap.set(1, t)
        }
    }
    rzc(t)
    {

        switch (this.Byp)
        {

            case 0:
                this.Oyp = t;
                break;
            case 1:
                this.Fyp = t
        }
    }
    Og()
    {

        var t = this.BigItemDataListMap.get(this.Byp);
        this.ScrollView.RefreshByData(t, () =>
        {

            switch (this.Byp)
            {

                case 0:
                    this.ywf(this.Oyp);
                    break;
                case 1:
                    this.ywf(this.Fyp);
                    var t = this.ScrollView.GetItemByKey(Math.max(this.kyp - 1, 0));
                    t && this.ScrollView.LateScrollTo(t)
            }
        })
    }
    Kyp()
    {

        var t = 0 === this.Byp ? this.Oyp : this.Fyp;
        this.Nyp?.RefreshMonsterInfoShow(t)
    }
}
exports.KurotatoEnemyDetailBookMainView = KurotatoEnemyDetailBookMainView;
class KurotatoEnemyDetailBookTabTog extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.OnTogClickCallBack = void 0;
        this.CanExecuteChangeFunc = void 0;
        this.pfm = () =>
        {

            this.OnTogClickCallBack?.(this.Data)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.pfm]]
    }
    OnStart()
    {

        this.GetExtendToggle(0).CanExecuteChange.Bind(() => !this.CanExecuteChangeFunc || this.CanExecuteChangeFunc(this.GridIndex))
    }
    Refresh(t, e, i)
    {

        t = 0 === (this.Data = t) ? "Survivor_Monster_Type" : "Survivor_Monster_Wave";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t)
    }
    OnSelected(t)
    {

        this.EUt(!0)
    }
    OnDeselected(t)
    {

        this.EUt(!1)
    }
    EUt(t)
    {

        t = t ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(t)
    }
}
exports.KurotatoEnemyDetailBookTabTog = KurotatoEnemyDetailBookTabTog;
//# sourceMappingURL=KurotatoEnemyDetailBookMainView.js.map
