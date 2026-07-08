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
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
KurotatoEnemyData_1 = require("../../Data/KurotatoEnemyData");
KurotatoEnemyDetailBookInfoPanel_1 = require("./KurotatoEnemyDetailBookInfoPanel");
KurotatoEnemyDetailBookItem_1 = require("./KurotatoEnemyDetailBookItem");
class KurotatoEnemyDetailBookMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.EMp = 1001;
        this.IMp = 0;
        this.TMp = 0;
        this.RMp = void 0;
        this.LMp = [0, 1];
        this.ScrollView = void 0;
        this.BigItemDataListMap = new Map;
        this.bMp = void 0;
        this.wMp = void 0;
        this.PMp = void 0;
        this.SPe = void 0;
        this.AMp = () =>
        {
            var t = new KurotatoEnemyDetailBookTabTog;
            return t.OnTogClickCallBack = this.UMp;
            t.CanExecuteChangeFunc = this.DMp, t
        };
        this.xMp = () =>
        {
            var t = new KurotatoEnemyDetailBookItem_1.KurotatoEnemyDetailBookBigItem;
            return t.CanGridItemExecuteChangeCb = this.BMp, t
        };
        this.UMp = t =>
        {
            this.IMp = t;
            this.RMp?.SelectGridProxy(t);
            this.SPe?.StopSequenceByKey("Switch", !1, !0);
            this.SPe?.PlayLevelSequenceByName("Switch");
            this.Og()
        };
        this.DMp = t =>
        {
            return this.RMp?.GetSelectedGridIndex() !== t
        };
        this.ywf = e =>
        {
            var i = this.ScrollView.GetDisplayGridStartIndex();
            s = this.ScrollView.GetDisplayGridEndIndex();
            this.rzc(e);
            for (let t = i; t <= s; t++)
            {
                var o = this.ScrollView.UnsafeGetGridProxy(t);
                o && o.CheckSelectedStateIsInBigItem(e)
            }
            this.kMp()
        };
        this.BMp = t =>
        {
            switch (this.IMp)
            {
                case 0:
                    return this.bMp !== t;
                case 1:
                    return this.wMp !== t
            }
            return !1
        };
        this.lPe = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UILoopScrollViewComponent], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIInturnAnimController]]
    }
    async OnBeforeStartAsync()
    {
        this.OpenParam && (t = this.OpenParam; this.EMp = t.TargetLevel; this.TMp = t.TargetWave; this.IMp = 0 < t.TargetWave ? 1 : 0);
        var t = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.PMp = new KurotatoEnemyDetailBookInfoPanel_1.KurotatoEnemyDetailBookInfoPanel(this);
        this.RMp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.AMp);
        this.ScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(3); this.GetItem(4).GetOwner(); this.xMp);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), t.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), t.push(this.PMp.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), t.push(this.RMp.RefreshByDataAsync(this.LMp)), await Promise.all(t);
        this.lqe.SetCloseCallBack(this.lPe);
        this.qMp()
    }
    OnBeforeShow()
    {
        var t = this.BigItemDataListMap.get(1);
        t = (t && 0 < t.length && (t = t[Math.max(this.TMp - 1, 0)].GetMonsterGridItemDataList()) && 0 < t.length && (this.wMp = t[0]); this.BigItemDataListMap.get(0));
        t && 0 < t.length && (t = t[0].GetMonsterGridItemDataList()) && 0 < t.length && (this.bMp = t[0]), 0 < this.TMp ? this.UMp(1) : this.UMp(0)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoEnemyDetailBookGridItemClick; this.ywf)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoEnemyDetailBookGridItemClick; this.ywf)
    }
    qMp()
    {
        var e = [];
        t = [];
        for (let t = 3; 1 <= t; t--)
        {
            var i = new KurotatoEnemyData_1.KurotatoEnemyDetailBookBigItemDataAll(this.EMp, t);
            0 < i.GetMonsterGridItemDataList().length && e.push(i)
        }
        var s;
        o = ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveByLevelId(this.EMp);
        if (o && 0 !== o.length)
        {
            for (const r of o) 1 !== r.WaveType && (s = r.Wave; s = new KurotatoEnemyData_1.KurotatoEnemyDetailBookBigItemDataWave(this.EMp, s; this.TMp), t.push(s));
            this.BigItemDataListMap.set(0, e);
            this.BigItemDataListMap.set(1, t)
        }
    }
    rzc(t)
    {
        switch (this.IMp)
        {
            case 0:
                this.bMp = t;
                break;
            case 1:
                this.wMp = t
        }
        for (const e of this.BigItemDataListMap.get(this.IMp))
        {
            e.CurSelectedGridItemData = void 0;
            for (const i of e.GetMonsterGridItemDataList()) i === t && (e.CurSelectedGridItemData = t)
        }
    }
    Og()
    {
        var t = this.BigItemDataListMap.get(this.IMp);
        this.ScrollView.RefreshByData(t, !1, () =>
        {
            switch (this.IMp)
            {
                case 0:
                    this.ywf(this.bMp);
                    break;
                case 1:
                    this.ywf(this.wMp);
                    this.ScrollView.ScrollToGridIndexLater(Math.max(this.TMp - 1, 0))
            }
        }, !0)
    }
    kMp()
    {
        var t = 0 === this.IMp ? this.bMp : this.wMp;
        this.PMp?.RefreshMonsterInfoShow(t)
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
