"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBuffItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlSmallTips_1 = require("../../../Activity/ActivityContent/DangoBrawl/Views/ItemTips/DangoBrawlSmallTips");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class DangoBrawlBattleBuffItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnClickBuff = void 0;
        this.zMM = 0;
        this.JMM = 0;
        this.ZMM = !1;
        this.Hea = void 0;
        this.eEM = void 0;
        this.tEM = void 0;
        this.iEM = () =>
        {
            DangoBrawlBattleBuffItem.rEM() && this.ZMM && (this.oEM(); this.eEM?.ShowTips(!1))
        };
        this.nEM = () =>
        {
            DangoBrawlBattleBuffItem.rEM() && this.ZMM && this.sEM()
        };
        this.BT1 = () =>
        {
            this.aEM();
            this.OnClickBuff?.(this.zMM)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITextureTransitionComponent], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.BT1]]
    }
    async OnBeforeStartAsync()
    {
        await this.hEM()
    }
    OnStart()
    {
        var t = this.GetTexture(0);
        i = this.GetUiTextureTransitionComponent(1);
        t?.SetUIActive(!1), i?.RootUIComp?.SetUIActive(!1);
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.lEM()
    }
    async hEM()
    {
        this.eEM = new DangoBrawlSmallTips_1.DangoBrawlSmallTips, await this.eEM.CreateByActorAsync(this.GetItem(4).GetOwner());
        this.eEM.SetUiActive(!1);
        var t = this.GetButton(3);
        t?.OnPointEnterCallBack.Bind(this.iEM), t?.OnPointExitCallBack.Bind(this.nEM)
    }
    lEM()
    {
        this.oEM();
        var t = this.GetButton(3);
        t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind()
    }
    _EM(t)
    {
        this.ZMM = t;
        this.GetTexture(0)?.SetUIActive(!t);
        this.GetUiTextureTransitionComponent(1)?.RootUIComp?.SetUIActive(t), t || this.aEM()
    }
    uEM(t)
    {
        this.JMM = t;
        this.GetText(2)?.SetText(t <= 0 ? "" : t.toString())
    }
    Refresh(t, i, e)
    {
        this.Hea?.StopCurrentSequence(!1, !0);
        this.SAt(t);
        this.cEM(t)
    }
    async SAt(t)
    {
        this.zMM = t.ConfigId;
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.ConfigId);
        void 0 !== t && (this.eEM?.Refresh(t.Name ?? "", t.Desc ?? ""), await this.dEM(t.GrayIcon, t.Icon, t.HoldIcon))
    }
    async dEM(t, i, e)
    {
        var s = this.GetTexture(0);
        a = this.GetUiTextureTransitionComponent(1);
        void 0 !== s && void 0 !== a && await Promise.all([this.SetTextureAsync(t, s);
this.SetTextureTransitionByPath(i, a, 0);
this.SetTextureTransitionByPath(e, a, 1);
this.SetTextureTransitionByPath(e, a, 2)])
    }
    cEM(t)
    {
        var i = t.Operation;
        if (void 0 !== i) switch (i)
        {
            case 0:
                break;
            case 1:
                this.mEM(t);
                break;
            case 2:
                this.gEM(t);
                break;
            case 3:
                this.fEM()
        }
        else this._EM(t.IsActivate);
        this.uEM(t.FloorValue)
    }
    mEM(t)
    {
        this._EM(!0);
        this.uEM(t.FloorValue);
        this.Hea?.PlayLevelSequenceByName(DangoBrawlBattleBuffItem.CEM)
    }
    gEM(t)
    {
        var i = this.JMM;
        t = t.FloorValue;
        this.uEM(t), i < t && this.Hea?.PlayLevelSequenceByName(DangoBrawlBattleBuffItem.pEM)
    }
    fEM()
    {
        this._EM(!1);
        this.uEM(0)
    }
    GetKey(t, i)
    {
        return t.ConfigId
    }
    static rEM()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    sEM()
    {
        this.oEM();
        this.tEM = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.tEM = void 0;
            this.eEM?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    oEM()
    {
        this.tEM?.Remove();
        this.tEM = void 0
    }
    aEM()
    {
        this.oEM(), !0 === this.eEM?.GetActive() && this.eEM.Hide()
    }
}(exports.DangoBrawlBattleBuffItem = DangoBrawlBattleBuffItem).CEM = "BuffUp";
DangoBrawlBattleBuffItem.pEM = "BuffStart";
//# sourceMappingURL=DangoBrawlBattleBuffItem.js.map
