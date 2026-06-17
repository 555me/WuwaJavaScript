"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaLogicFactory = void 0;
const PhantomArenaFieldLogic_1 = require("./PhantomArenaFieldLogic"),
    PhantomArenaNormalLogic_1 = require("./PhantomArenaNormalLogic"),
    PhantomArenaToolLogic_1 = require("./PhantomArenaToolLogic");
class PhantomArenaLogicFactory {
    static CreateLogic(o, a, e) {
        return new(1 === a ? PhantomArenaNormalLogic_1.PhantomArenaNormalLogic : 3 === a ? PhantomArenaFieldLogic_1
            .PhantomArenaFieldLogic : 2 === a ? PhantomArenaToolLogic_1.PhantomArenaToolLogic :
            PhantomArenaNormalLogic_1.PhantomArenaNormalLogic)(o, e)
    }
}
exports.PhantomArenaLogicFactory = PhantomArenaLogicFactory;
//# sourceMappingURL=PhantomArenaLogicFactory.js.map
