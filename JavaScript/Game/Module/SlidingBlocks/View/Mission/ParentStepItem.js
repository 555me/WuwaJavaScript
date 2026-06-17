"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ParentStepItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ChildStepItem_1 = require("./ChildStepItem");
class ParentStepItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.TitleSequencePlayer = void 0, this.Qct = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.GetText(1)
            ?.SetUIActive(!1);
        var e = this.GetItem(3),
            e = (e.SetUIActive(!0), this.TitleSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(e),
                new ChildStepItem_1.ChildStepItem),
            t = this.GetItem(2),
            i = (await e.CreateByActorAsync(t.GetOwner()), e.SetUiActive(!1), this.Qct.push(e), ModelManager_1
                .ModelManager.SlidingBlocksModel.GameData);
        switch (i.PlayMode) {
            case "Normal":
                await this.oZC(i.ServerData);
                break;
            case "Endless":
                await this.nZC(i, i.ServerData)
        }
    }
    OnTick(e) {
        for (const t of this.Qct) t.OnTick(e)
    }
    async oZC(e) {
        this.GetText(0)
            ?.SetUIActive(!1), this.Qct[0].SetTextKey(e.AchieveTextKey ?? ""), await this.Qct[0].ShowAsync()
    }
    async nZC(e, t) {
        var i = this.GetText(0),
            i = (i.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.AchieveTextKey ?? "", t
                .HistoryScore.toString()), e.Targets);
        if (i && i.length) {
            let s = 0;
            const a = [],
                r = [],
                n = this.GetItem(2);
            i.forEach(e => {
                let t = void 0;
                var i;
                this.Qct.length > s ? ((t = this.Qct[s])
                    .InitByOpenParam(e), r.push(t.ShowAsync())) : (i = LguiUtil_1.LguiUtil.CopyItem(
                    n, n.GetParentAsUIItem()), t = new ChildStepItem_1.ChildStepItem, a.push(t
                    .CreateThenShowByActorAsync(i.GetOwner(), e)), this.Qct.push(t)), s++
            }), await Promise.all(a), await Promise.all(r)
        }
    }
}
exports.ParentStepItem = ParentStepItem;
//# sourceMappingURL=ParentStepItem.js.map
