"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpponentArea = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
LoadAsyncPromise_1 = require("../../../UiComponent/LoadAsyncPromise");
PhantomArenaAiManager_1 = require("../Ai/PhantomArenaAiManager");
PhantomArenaFieldArea_1 = require("../View/Field/PhantomArenaFieldArea");
PhantomArenaOpponentRolePanel_1 = require("../View/Panel/PhantomArenaOpponentRolePanel");
OpponentFunctionArea_1 = require("./OpponentFunctionArea");
OpponentHandArea_1 = require("./OpponentHandArea");
class OpponentArea
{

    constructor()
    {

        this.ViewProxy = void 0;
        this.FunctionalArea = void 0;
        this.HandArea = void 0;
        this.RolePanel = void 0;
        this.FiledArea = void 0;
        this.T01 = void 0;
        this.DrawCardCurveX = void 0;
        this.DrawCardCurveY = void 0;
        this.DiscardCardCurveX = void 0;
        this.DiscardCardCurveY = void 0;
        this.MoveLocationCurve = void 0;
        this.RecycleCurve = void 0
    }
    async Pi1(a)
    {

        this.FunctionalArea = new OpponentFunctionArea_1.OpponentFunctionArea;
        this.FunctionalArea.RegisterBattleArea(this), await this.FunctionalArea.CreateThenShowByActorAsync(a.GetOwner())
    }
    async nFe(a)
    {

        this.RolePanel = new PhantomArenaOpponentRolePanel_1.PhantomArenaOpponentRolePanel;
        this.RolePanel.RegisterBattleArea(this), await this.RolePanel.CreateThenShowByActorAsync(a.GetOwner())
    }
    async Ai1(a)
    {

        this.HandArea = new OpponentHandArea_1.OpponentHandArea;
        this.HandArea.RegisterBattleArea(this), await this.HandArea.CreateThenShowByActorAsync(a.GetOwner())
    }
    async Miu()
    {

        var a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleCurveX");
        a = new LoadAsyncPromise_1.LoadAsyncPromise(a, UE.CurveFloat, 102);
        this.DrawCardCurveX = await a.Promise
    }
    async kiu()
    {

        var a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleNPCCurveY");
        a = new LoadAsyncPromise_1.LoadAsyncPromise(a, UE.CurveFloat, 102);
        this.DrawCardCurveY = await a.Promise
    }
    async Oiu()
    {

        var a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleCurveX_1");
        a = new LoadAsyncPromise_1.LoadAsyncPromise(a, UE.CurveFloat, 102);
        this.DiscardCardCurveX = await a.Promise
    }
    async qiu()
    {

        var a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleNPCCurveY_1");
        a = new LoadAsyncPromise_1.LoadAsyncPromise(a, UE.CurveFloat, 102);
        this.DiscardCardCurveY = await a.Promise
    }
    async hau()
    {

        var a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleNPCPlayCurve");
        a = new LoadAsyncPromise_1.LoadAsyncPromise(a, UE.CurveFloat, 102);
        this.MoveLocationCurve = await a.Promise
    }
    async Chu()
    {

        var a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleNPCRecycle");
        a = new LoadAsyncPromise_1.LoadAsyncPromise(a, UE.CurveFloat, 102);
        this.RecycleCurve = await a.Promise
    }
    async Iiu()
    {

        await Promise.all([this.Miu();
this.kiu();
this.Oiu();
this.qiu();
this.hau();
this.Chu()])
    }
    async InitArea(a, e, i, t)
    {

        await Promise.all([this.Ai1(a);
this.Pi1(e);
this.nFe(i);
this.Iiu();
this.GNm(t)])
    }
    RegisterViewProxy(a)
    {

        this.ViewProxy = a;
        this.T01 = new PhantomArenaAiManager_1.PhantomArenaAiManager(a)
    }
    async StartAiOperation()
    {

        var a = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData;
        a = (await a.InitPromise?.Promise; a.GetNpcAiOperationList());
        this.T01.ClearAllOperation();
        this.T01.SetOperationList(a), await this.T01.ExecuteAllOperation();
        this.T01.IsClear ? Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "已经退出副本,不执行后续逻辑") : await ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.RequestPhantomBattleNpcShowOverRequest()
    }
    RefreshAll(a)
    {

        this.RolePanel.RefreshAll(a);
        this.FunctionalArea.RefreshAllBattleCard();
        this.RefreshFiledArea()
    }
    RefreshLifeNumWithEffect()
    {

        this.RolePanel.RefreshLifeNumWithEffect()
    }
    Clear()
    {

        this.T01.Clear()
    }
    async CallHandCardListToFight(a)
    {

        var e = [];
        for (const i of a) e.push(this.FunctionalArea.TrySettingCard(i.kg1, i.Gg1.Qg1));
        await Promise.all(e)
    }
    async CallLibraryCardListToFight(a)
    {

        var e = [];
        for (const i of a) e.push(this.FunctionalArea.TrySettingCardFromLibrary(i.kg1, i.Gg1.Qg1));
        await Promise.all(e)
    }
    async GNm(a)
    {

        ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb || (this.FiledArea = new PhantomArenaFieldArea_1.PhantomArenaFieldArea; this.FiledArea.RegisterViewProxy(this.ViewProxy), await this.FiledArea.CreateThenShowByActorAsync(a.GetOwner()))
    }
    async RefreshFiledArea()
    {

        await this.FiledArea?.Refresh(ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.FieldData);
        this.RolePanel.RefreshField()
    }
    async LockFiledArea()
    {

        await this.RefreshFiledArea();
        this.SwitchFieldState(Info_1.Info.IsInGamepad())
    }
    async UnlockFiledArea()
    {

        await this.RefreshFiledArea();
        this.SwitchFieldState(Info_1.Info.IsInGamepad())
    }
    SwitchFieldState(a)
    {

        this.FiledArea?.SwitchFieldState(!a);
        this.RolePanel.SwitchFieldState(a)
    }
}
exports.OpponentArea = OpponentArea;
//# sourceMappingURL=OpponentArea.js.map
