"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FollowShooterProcessorFactory = void 0;
const JellyfishFollowShooterProcessor_1 = require("./JellyfishFollowShooterProcessor");
NormalFollowShooterProcessor_1 = require("./NormalFollowShooterProcessor");
class FollowShooterProcessorFactory
{
    static CreateProcessor(o)
    {
        return new("JellyFish" === o?.Type ? JellyfishFollowShooterProcessor_1.JellyfishFollowShooterProcessor : NormalFollowShooterProcessor_1.NormalFollowShooterProcessor)(o)
    }
}
exports.FollowShooterProcessorFactory = FollowShooterProcessorFactory;
//# sourceMappingURL=FollowShooterProcessorFactory.js.map
