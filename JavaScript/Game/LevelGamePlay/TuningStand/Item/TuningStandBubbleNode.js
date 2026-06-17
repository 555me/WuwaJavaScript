"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TuningStandLineItem = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
LevelSequencePlayer_1 = require("../../../Module/Common/LevelSequencePlayer");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class TuningStandLineItem extends UiPanelBase_1.UiPanelBase
{

    constructor(e)
    {

        super();
        this.MusicPath = e;
        this.MusicItem = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.MusicItem = new TuningStandLineNodeItem, await this.MusicItem.CreateThenShowByResourceIdAsync(this.MusicPath; this.GetItem(0))
    }
    OnBeforeDestroy()
    {

        this.MusicItem = void 0
    }
    OnStartAnim()
    {

        this.MusicItem?.OnStartAnim()
    }
    async OnLinkComplete()
    {

        await this.MusicItem?.OnLinkComplete()
    }
    async OnBeforeLinkComplete()
    {

        await this.MusicItem?.OnBeforeLinkComplete()
    }
    GetActiveNode(e)
    {

        return this.MusicItem.GetActiveNode(e)
    }
}
exports.TuningStandLineItem = TuningStandLineItem;
class TuningStandLineNodeItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.SequencePlayer = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    OnStart()
    {

        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(0))
    }
    OnStartAnim()
    {

        this.SequencePlayer?.PlayLevelSequenceByName("In")
    }
    async OnLinkComplete()
    {

        await this.SequencePlayer?.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise)
    }
    async OnBeforeLinkComplete()
    {

        await this.SequencePlayer?.PlaySequenceAsync("Up", new CustomPromise_1.CustomPromise)
    }
    OnBeforeDestroy()
    {

        this.SequencePlayer = void 0
    }
    GetActiveNode(e)
    {

        e = e === IAction_1.ETuningStandGridType.Start1 ? 2 : 1;
        return this.GetItem(e)
    }
}
//# sourceMappingURL=TuningStandBubbleNode.js.map
