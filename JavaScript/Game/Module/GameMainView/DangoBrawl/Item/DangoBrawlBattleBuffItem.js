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
        this.tGM = 0;
        this.iGM = 0;
        this.rGM = !1;
        this.Hea = void 0;
        this.oGM = void 0;
        this.nGM = void 0;
        this.sGM = () =>
        {
            DangoBrawlBattleBuffItem.aGM() && this.rGM && (this.hGM(); this.oGM?.ShowTips(!1))
        };
        this.lGM = () =>
        {
            DangoBrawlBattleBuffItem.aGM() && this.rGM && this._GM()
        };
        this.BT1 = () =>
        {
            this.uGM();
            this.OnClickBuff?.(this.tGM)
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
        await this.cGM()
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
        this.dGM()
    }
    async cGM()
    {
        this.oGM = new DangoBrawlSmallTips_1.DangoBrawlSmallTips, await this.oGM.CreateByActorAsync(this.GetItem(4).GetOwner());
        this.oGM.SetUiActive(!1);
        var t = this.GetButton(3);
        t?.OnPointEnterCallBack.Bind(this.sGM), t?.OnPointExitCallBack.Bind(this.lGM)
    }
    dGM()
    {
        this.hGM();
        var t = this.GetButton(3);
        t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind()
    }
    mGM(t)
    {
        this.rGM = t;
        this.GetTexture(0)?.SetUIActive(!t);
        this.GetUiTextureTransitionComponent(1)?.RootUIComp?.SetUIActive(t), t || this.uGM()
    }
    gGM(t)
    {
        this.iGM = t;
        this.GetText(2)?.SetText(t <= 0 ? "" : t.toString())
    }
    Refresh(t, i, e)
    {
        this.Hea?.StopCurrentSequence(!1, !0);
        this.SAt(t);
        this.fGM(t)
    }
    async SAt(t)
    {
        this.tGM = t.ConfigId;
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.ConfigId);
        void 0 !== t && (this.oGM?.Refresh(t.Name ?? "", t.Desc ?? ""), await this.pGM(t.GrayIcon, t.Icon, t.HoldIcon))
    }
    async pGM(t, i, e)
    {
        var s = this.GetTexture(0);
        a = this.GetUiTextureTransitionComponent(1);
        void 0 !== s && void 0 !== a && await Promise.all([this.SetTextureAsync(t, s);
this.SetTextureTransitionByPath(i, a, 0);
this.SetTextureTransitionByPath(e, a, 1);
this.SetTextureTransitionByPath(e, a, 2)])
    }
    fGM(t)
    {
        var i = t.Operation;
        if (void 0 !== i) switch (i)
        {
            case 0:
                break;
            case 1:
                this.vGM(t);
                break;
            case 2:
                this.yGM(t);
                break;
            case 3:
                this.SGM()
        }
        else this.mGM(t.IsActivate);
        this.gGM(t.FloorValue)
    }
    vGM(t)
    {
        this.mGM(!0);
        this.gGM(t.FloorValue);
        this.Hea?.PlayLevelSequenceByName(DangoBrawlBattleBuffItem.MGM)
    }
    yGM(t)
    {
        var i = this.iGM;
        t = t.FloorValue;
        this.gGM(t), i < t && this.Hea?.PlayLevelSequenceByName(DangoBrawlBattleBuffItem.EGM)
    }
    SGM()
    {
        this.mGM(!1);
        this.gGM(0)
    }
    GetKey(t, i)
    {
        return t.ConfigId
    }
    static aGM()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    _GM()
    {
        this.hGM();
        this.nGM = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.nGM = void 0;
            this.oGM?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    hGM()
    {
        this.nGM?.Remove();
        this.nGM = void 0
    }
    uGM()
    {
        this.hGM(), !0 === this.oGM?.GetActive() && this.oGM.Hide()
    }
}(exports.DangoBrawlBattleBuffItem = DangoBrawlBattleBuffItem).MGM = "BuffUp";
DangoBrawlBattleBuffItem.EGM = "BuffStart";
//# sourceMappingURL=DangoBrawlBattleBuffItem.js.map
