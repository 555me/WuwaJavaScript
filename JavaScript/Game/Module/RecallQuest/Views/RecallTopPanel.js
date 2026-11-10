"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallTopPanel = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
BattleEntranceButton_1 = require("../../BattleUi/Views/BattleChildView/BattleEntranceButton");
BattleVisibleChildView_1 = require("../../BattleUi/Views/BattleChildView/BattleVisibleChildView");
FunctionController_1 = require("../../Functional/FunctionController");
class RecallTopPanel extends BattleVisibleChildView_1.BattleVisibleChildView
{
    constructor()
    {
        super(...arguments);
        this.mUy = new Map;
        this.I7t = new Map;
        this.Het = void 0;
        this.gUy = void 0;
        this.fUy = !1;
        this.DSe = (e, t, i) =>
        {
            if (t === Protocol_1.Aki.Protocol.hTs.a3_)
            {
                let e = !1;
                t = ModelManager_1.ModelManager.RecallQuestModel.GetCurrentRecallFunctionIds();
                (e = t.length !== this.gUy?.length ? !0 : e) && this.Svt()
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async InitializeAsync()
    {
        this.InitChildType(3);
        this.mUy.clear();
        this.mUy.set(10049, 1);
        this.mUy.set(10018, 2);
        this.Het = [], await Promise.all([this.CUy(10019);
this.CUy(10049);
this.CUy(10018)])
    }
    async CUy(e)
    {
        var t;
        this.mUy.has(e) && (t = this.mUy.get(e); t = this.GetItem(t), await this.Vtt(t, void 0, e, !0, !1, 3))
    }
    async Vtt(e; t = void 0; i = void 0; n = !1; o = !0; s = 3)
    {
        t = {
            RedDotName: t,
            FunctionType: i,
            ChildType: s,
            HideInGamepad: n,
            HideByRoleConfig: o
        };
        s = new BattleEntranceButton_1.BattleEntranceButton;
        return await s.NewByRootActorAsync(e.GetOwner(), t), s.BindOnClicked(() =>
        {
            FunctionController_1.FunctionController.OpenFunctionRelateView(i)
        });
        this.Het.push(s);
        this.I7t.set(i, s), s
    }
    OnShowBattleChildView()
    {
        this.Ore();
        this.Svt()
    }
    OnHideBattleChildView()
    {
        this.kre()
    }
    Ore()
    {
        this.fUy || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange; this.DSe); this.fUy = !0)
    }
    kre()
    {
        this.fUy && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange; this.DSe); this.fUy = !1)
    }
    Svt()
    {
        if (this.Het)
        {
            for (const i of this.Het) i.SetVisible(0, !1), i.HideBattleVisibleChildView();
            var e = ModelManager_1.ModelManager.RecallQuestModel.GetCurrentRecallFunctionIds();
            if (this.gUy = e)
                for (const n of e)
                {
                    var t = ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallFunctionConfig(n);
                    t = this.I7t.get(t.FunctionId);
                    t && (t.SetVisible(0, !0); t.ShowBattleVisibleChildView())
                }
        }
    }
}
exports.RecallTopPanel = RecallTopPanel;
//# sourceMappingURL=RecallTopPanel.js.map
