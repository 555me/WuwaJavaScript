"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeNodeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeLevelItem_1 = require("./MotorcycleTechTreeLevelItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class MotorcycleTechTreeNodeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Node = void 0, this.GLl = void 0, this.Hea = void 0, this.Z6g = !1, this
            .OnClickToggleBack = void 0, this.j1a = () => new MotorcycleTechTreeLevelItem_1
            .MotorcycleTechTreeLevelItem, this.vmf = () => {
                this.OnClickToggleBack?.(this.Node, this.GetExtendToggle(0))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [4, UE.UIItem],
            [3, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIHorizontalLayout]
        ], this.BtnBindInfo = [
            [0, this.vmf]
        ]
    }
    OnStart() {
        this.GLl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8), this.j1a), this.Hea =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        void 0 !== this.Node && (this.Hea.StopSequenceByKey("Start"), this.Hea.PlayLevelSequenceByName("Start"))
    }
    PlayNodeSequence() {
        this.Z6g || (this.Hea.StopSequenceByKey("Start"), this.Hea.PlayLevelSequenceByName("Start"), this
            .Z6g = !0)
    }
    RefreshNodeData(e) {
        if (e) {
            this.Node = e;
            var t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e.NodeId),
                r = e.Status,
                i = -1 === r,
                s = 1 === r,
                r = 0 === r,
                o = ModelManager_1.ModelManager.MotorcycleDevelopModel.IsPreNodeActivated(e),
                i = i || !o,
                h = this.GetItem(1),
                a = this.GetSprite(2),
                c = this.GetTexture(3),
                n = this.GetItem(6),
                i = (h.SetUIActive(!1), a.SetUIActive(!1), c.SetChangeColor(!1, c.changeColor), n.SetUIActive(!
                        1), this.GetItem(4)
                    .SetUIActive(i), this.GetItem(7)
                    .SetUIActive(i), ModelManager_1.ModelManager.MotorcycleDevelopModel.CanUpgradeNode(e)),
                l = (r ? (h.SetUIActive(!0), a.SetUIActive(!1), n.SetUIActive(o && i)) : s && (r = e
                    .NodeLevel >= t.TechLv.length, h.SetUIActive(!0), a.SetUIActive(!0), c.SetChangeColor(!
                        0, c.changeColor), n.SetUIActive(!r && i)), e.NodeLevel),
                u = [];
            for (let e = 0; e < t.TechLv.length; e++) {
                var d = {
                    TargetLevel: e + 1,
                    CurLevel: l
                };
                u.push(d)
            }
            this.SetTextureByPath(t.Icon, this.GetTexture(3)), this.SetTextureByPath(t.Icon, this.GetTexture(
                5)), this.GLl.RefreshByData(u)
        }
    }
    Refresh(e, t, r) {
        this.RefreshNodeData(e)
    }
    SelectNode() {
        this.vmf()
    }
}
exports.MotorcycleTechTreeNodeItem = MotorcycleTechTreeNodeItem;
//# sourceMappingURL=MotorcycleTechTreeNodeItem.js.map
